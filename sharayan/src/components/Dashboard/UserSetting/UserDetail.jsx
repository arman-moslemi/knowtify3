import { InputWithIcon } from "../../General";
import { FaBuilding, FaEnvelope, FaMobileAlt, FaLock, FaUser } from "react-icons/fa";
import { ButtonMain, MainModal } from "../../../components"
import { useState, useEffect } from "react";
import Cookies from "universal-cookie";
import axios from "axios";
import { apiUrl } from "../../../commons/inFormTypes";





const UserDetail = () => {
    const toStr = (x) => (x == null ? "" : String(x));
    const [showModal, setShowModal] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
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
            axios.get(apiUrl + "user", { headers: { Authorization: token } })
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
                { headers: { Authorization: `${cookies.get('token')}` } }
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
    return (

        <>
            <div className="grid grid-cols-3 sm:grid-cols-1 gap-4">
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label="نام و نام خانوادگی"
                        icon={<FaUser />}
                        iconColor="#ced6e3"
                        type="text"
                        value={form.fullName}
                        onChange={onChange("fullName")}
                    />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label="تغییر آدرس ایمیل"
                        icon={<FaEnvelope />}
                        iconColor="#ced6e3"
                        type="email"
                        placeholder="info@yahoo.com"
                        value={form.email}
                        onChange={onChange("email")}
                    />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label="تغییر شماره تماس"
                        icon={<FaMobileAlt />}
                        iconColor="#ced6e3"
                        type="text"
                        placeholder="09120760632"
                        value={form.phoneNumber}
                        onChange={onChange("phoneNumber")}
                    />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label="تغییر نام شرکت"
                        icon={<FaBuilding />}
                        iconColor="#ced6e3"
                        type="text"
                        placeholder="شرکت توسعه هوشمند ورنا ایرانیان"
                        value={form.company}
                        onChange={onChange("company")}
                    />
                </div>

            </div>
            <div className="flex items-center justify-end">
                <div className="w-[135px] sm:w-full h-[40px]  mt-5 sm:mt-9 ml-4">
                    <ButtonMain btFunction={openPasswordModal}>
                        تغییر رمزعبور
                    </ButtonMain>
                </div>
                {
                    showPasswordModal && (
                        <MainModal
                            w={"22%"}
                            title={"تغییر رمزعبور"}
                            setShowModal={setShowPasswordModal}
                            buttonName={null}>
                            <div className="border-t border-t-bgGray mt-2">

                                <div className="text-right mb-2 mt-4">
                                    <InputWithIcon
                                        label="رمزعبور جدید"
                                        icon={<FaLock />}
                                        iconColor="#ced6e3"
                                        type="password"
                                        placeholder="12@Nm@09"

                                    />
                                </div>


                                <div className="text-right my-2">
                                    <InputWithIcon
                                        label="تکرار رمزعبور جدید"
                                        icon={<FaLock />}
                                        iconColor="#ced6e3"
                                        type="password"
                                        placeholder="12@NM@09"

                                    />
                                </div>


                                <div className="flex justify-center space-x-4">
                                    <button
                                        onClick={() => setShowPasswordModal(false)}
                                        className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                                        ذخیره
                                    </button>

                                </div>
                            </div>
                        </MainModal>
                    )
                }
                <div className="w-[135px] sm:w-full h-[40px]   mt-5 sm:mt-9">
                    <ButtonMain btFunction={handleSave} disabled={saving}>
                        {saving ? "در حال ذخیره..." : "ذخیره"}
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
                       تغییرات شما با موفقیت ذخیره شد !
                    </p> />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label="تغییر شماره تماس"
                        icon={<FaMobileAlt />}
                        iconColor="#ced6e3"
                        type="number"
                        placeholder="09120760632"

                    />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label="تغییر نام شرکت"
                        icon={<FaBuilding />}
                        iconColor="#ced6e3"
                        type="text"
                        placeholder="شرکت توسعه هوشمند ورنا ایرانیان"

                    />
                </div>

            </div>
            <div className="flex items-center justify-end">
                <div className="w-[135px] sm:w-full h-[40px]  mt-5 sm:mt-9 ml-4">
                    <ButtonMain btFunction={openPasswordModal}>
                        تغییر رمزعبور
                    </ButtonMain>
                </div>
                {
                    showPasswordModal && (
                        <MainModal
                            w={"22%"}
                            title={"تغییر رمزعبور"}
                            setShowModal={setShowPasswordModal}
                            buttonName={null}>
                            <div className="border-t border-t-bgGray mt-2">

                                <div className="text-right mb-2 mt-4">
                                    <InputWithIcon
                                        label="رمزعبور جدید"
                                        icon={<FaLock />}
                                        iconColor="#ced6e3"
                                        type="password"
                                        placeholder="12@Nm@09"

                                    />
                                </div>


                                <div className="text-right my-2">
                                    <InputWithIcon
                                        label="تکرار رمزعبور جدید"
                                        icon={<FaLock />}
                                        iconColor="#ced6e3"
                                        type="password"
                                        placeholder="12@NM@09"

                                    />
                                </div>


                                <div className="flex justify-center space-x-4">
                                    <button
                                        onClick={() => setShowPasswordModal(false)}
                                        className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                                        ذخیره
                                    </button>

                                </div>
                            </div>
                        </MainModal>
                    )
                }
                <div className="w-[135px] sm:w-full h-[40px]   mt-5 sm:mt-9">
                    <ButtonMain btFunction={openModal}>
                        ذخیره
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
                                    تغییرات شما با موفقیت ذخیره شد !
                                </p>

                                <div className="flex justify-center space-x-4">
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                                        ادامه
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