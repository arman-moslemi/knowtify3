import { InputWithIcon } from "../../General";
import { FaBuilding, FaEnvelope, FaMobileAlt, FaLock, FaUser } from "react-icons/fa";
import { ButtonMain, MainModal } from "../../../components"
import { useState, useEffect } from "react";
import Cookies from "universal-cookie";
import axios from "axios";
import { apiUrl, defaultLanguage } from "../../../commons/inFormTypes";
import { useTranslation } from "react-i18next";




const UserDetail = () => {
    const { t, i18n } = useTranslation("userSetting");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
    const toStr = (x) => (x == null ? "" : String(x));
    const [showModal, setShowModal] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [passAlert, setPassAlert] = useState("");
    const [saveError, setSaveError] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        company: "",
        phoneNumber: "",
    });
    const openModal = () => {
        setShowModal(true)

    }
    const openPasswordModal = () => {
        setShowPasswordModal(true)

    }


    useEffect(() => {
        const cookies = new Cookies();

        // 1) بخون از کوکی (سریع)
        let cookieUser = {};
        try { cookieUser = JSON.parse(cookies.get("user") || "{}"); } catch { }
        const fromCookies = {
            email: cookieUser.email || cookies.get("email") || "",
            fullName:
                cookieUser.fullName ||
                cookieUser["full-name"] ||
                cookies.get("displayName") ||
                "",
            company: cookieUser.company || cookies.get("company") || "",
            phoneNumber:
                cookieUser.phoneNumber ||
                cookieUser["phone-number"] ||
                cookies.get("phoneNumber") ||
                "",
        };
        setForm((f) => ({ ...f, ...fromCookies }));

        // 2) اگر چیزی ناقص بود و توکن داریم، همون‌جا از API به‌روز کن
        const token = cookies.get("token");
        const needsFetch =
            !fromCookies.fullName || !fromCookies.company || !fromCookies.phoneNumber;

        if (token && needsFetch) {
            axios.get(apiUrl + "user", {
                headers: { Authorization: token }, 'X-Content-Type-Options': "nosniff",
                'X-XSS-Protection': "1; mode=block",
                "Referrer-Policy": "same-origin",
                "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
                "language": defaultLanguage,
            })
                .then((res) => {
                    const raw = res?.data || {};
                    const normalized = {
                        email: raw?.email || fromCookies.email,
                        fullName:
                            raw?.["full-name"] || raw?.full_name || raw?.fullName || fromCookies.fullName,
                        company: raw?.company || fromCookies.company,
                        phoneNumber:
                            raw?.["phone-number"] ||
                            raw?.phone_number ||
                            raw?.phoneNumber ||
                            fromCookies.phoneNumber,
                    };
                    setForm((f) => ({ ...f, ...normalized }));
                    // کش دوباره در کوکی برای دفعات بعد
                    cookies.set("user", JSON.stringify(normalized), { path: "/" });
                })
                .catch(() => { });
        }
    }, []);
    console.log(form.phoneNumber)
    const onChange = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));
    //   const onChange = (k) => (e) =>console.log(e.target.value);
    const handleSave = async () => {
        setSaveError("");
        const cookies = new Cookies();
        const token = cookies.get("token");
        console.log(form)
        if (!token) {
            setSaveError("توکن ورود یافت نشد. لطفاً دوباره وارد شوید.");
            setShowModal(true);
            return;
        }
        const payload = {
            "full-name": form.fullName?.trim(),
            "phone-number": form.phoneNumber?.trim(),
            "company": form.company?.trim(),
            "email": form.email?.trim(), // اگر سرور اجازه ویرایش ایمیل می‌دهد
        };

        setSaving(true);
        try {
            const res = await axios.put(
                apiUrl + "user",
                payload,
                {
                    headers: { Authorization: `${cookies.get('token')}` }, 'X-Content-Type-Options': "nosniff",
                    'X-XSS-Protection': "1; mode=block",
                    "Referrer-Policy": "same-origin",
                    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
                    "language": defaultLanguage,
                }
            );

            // پاسخ را نرمال کن (اگر بدنه برمی‌گردد)
            const raw = res?.data || {};
            const normalized = {
                email: toStr(raw?.email ?? payload.email ?? ""),
                fullName: toStr(raw?.["full-name"] || raw?.full_name || raw?.fullName || payload["full-name"] || ""),
                company: toStr(raw?.company ?? payload.company ?? ""),
                phoneNumber: toStr(
                    raw?.["phone-number"] || raw?.phone_number || raw?.phoneNumber || payload["phone-number"] || ""
                ),
            };

            // فرم و کوکی را به‌روز کن
            setForm(f => ({ ...f, ...normalized }));
            cookies.set("user", JSON.stringify(normalized), { path: "/" });

            setShowModal(true); // موفقیت
        } catch (e) {
            console.error(e);
            setSaveError(
                e?.response?.data?.message || "ذخیره اطلاعات با خطا مواجه شد. لطفاً دوباره تلاش کنید."
            );
            setShowModal(true);
        } finally {
            setSaving(false);
        }
    };
    const handleChangePassword = async () => {
        if (newPassword.trim() === "" || repeatPassword.trim() === "") {
            setPassAlert("رمز عبور نمی‌تواند خالی باشد");
            return;
        }

        if (newPassword !== repeatPassword) {
            setPassAlert("رمزها یکسان نیستند");
            return;
        }

        const cookies = new Cookies();
        const token = cookies.get("token");
        if (!token) {
            alert("توکن ورود یافت نشد. لطفاً دوباره وارد شوید.");
            return;
        }

        try {
            await axios.post(
                apiUrl + "reset-password",
                {
                    password: newPassword,
                    email: form.email,
                }, // 👈 adjust if backend expects another key
                {
                    headers: {
                        Authorization: `${token}`,
                        "Content-Type": "application/json",
                        language: defaultLanguage,
                    },
                }
            );

            // alert("رمز عبور با موفقیت تغییر یافت");
            setShowPasswordModal(false);
            setShowModal(true);
            setNewPassword("");
            setRepeatPassword("");
        } catch (e) {
            console.error(e);
            alert("خطا در تغییر رمز عبور. دوباره تلاش کنید.");
        }
    };
    return (

        <>
            <div className="grid grid-cols-3 sm:grid-cols-1 gap-4">
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label={t('form.labels.full_name')}
                        icon={<FaUser />}
                        iconColor="#ced6e3"
                        type="text"
                        value={form.fullName}
                        onChange={onChange("fullName")}
                        rtl={isFA}
                    />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label={t('form.labels.email')}
                        icon={<FaEnvelope />}
                        iconColor="#ced6e3"
                        type="email"
                        placeholder={t('form.placeholders.email')}
                        value={form.email}
                        onChange={onChange("email")}
                        rtl={isFA}
                    />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label={t('form.labels.phone')}
                        icon={<FaMobileAlt />}
                        iconColor="#ced6e3"
                        type="text"
                        placeholder={t('form.placeholders.phone')}
                        value={form.phoneNumber}
                        onChange={onChange("phoneNumber")}
                        rtl={isFA}
                    />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label={t('form.labels.company')}
                        icon={<FaBuilding />}
                        iconColor="#ced6e3"
                        type="text"
                        placeholder={t('form.placeholders.company')}
                        value={form.company}
                        onChange={onChange("company")}
                        rtl={isFA}
                    />
                </div>

            </div>
            <div className="flex items-center justify-end">
                <div className={`w-[135px] sm:w-full h-[40px]  mt-5 sm:mt-9 ${isFA ? "ml-4" : "mr-4"}`}>
                    <ButtonMain btFunction={openPasswordModal}>
                        {t('buttons.change_password')}
                    </ButtonMain>
                </div>
                {
                    showPasswordModal && (
                        <MainModal
                            w={"22%"}
                            title={t('buttons.change_password')}
                            setShowModal={setShowPasswordModal}
                            buttonName={null}>
                            <div className="border-t border-t-bgGray mt-2">

                                <div className={`${isFA ? "text-right" : "text-left"} mb-2 mt-4`}>
                                    <InputWithIcon
                                        label={t('password_modal.new_password')}
                                        icon={<FaLock />}
                                        iconColor="#ced6e3"
                                        type="password"
                                        placeholder={t('password_modal.new_password')}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        rtl={isFA}
                                    />
                                </div>


                                <div className={`${isFA ? "text-right" : "text-left"} my-2`}>
                                    <InputWithIcon
                                        label={t('password_modal.repeat_password')}
                                        icon={<FaLock />}
                                        iconColor="#ced6e3"
                                        type="password"
                                        placeholder={t('password_modal.repeat_password')}
                                        value={repeatPassword}
                                        onChange={(e) => setRepeatPassword(e.target.value)}
                                        rtl={isFA}
                                    />
                                </div>
                                <div className="mb-3">
                                    <p className="font-IRANYekanBold text-[13px] text-mainRed">{passAlert}</p>
                                </div>


                                <div className="flex justify-center space-x-4">
                                    <button
                                        onClick={handleChangePassword}
                                        className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                                    >
                                        {t('buttons.save')}
                                    </button>

                                </div>
                            </div>
                        </MainModal>
                    )
                }
                <div className="w-[135px] sm:w-full h-[40px]   mt-5 sm:mt-9">
                    <ButtonMain btFunction={handleSave} disabled={saving}>
                        {saving ? t('buttons.saving') : t('buttons.save')}
                    </ButtonMain>
                </div>
                {
                    showModal && (
                        <MainModal
                            w={"22%"}
                            title={""}
                            setShowModal={setShowModal}
                            buttonName={null}>
                            <div className="text-center">
                                <p className="text-center text-black font-IRANYekanMedium my-4">
                                    {t('save_modal.success_message')}
                                </p>

                                <div className="flex justify-center space-x-4">
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                                        {t('save_modal.continue')}
                                    </button>

                                </div>
                            </div>
                        </MainModal>
                    )
                }
            </div>
        </>
    )
}

export default UserDetail;