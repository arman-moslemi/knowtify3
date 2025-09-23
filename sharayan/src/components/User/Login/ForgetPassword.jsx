import { useState } from "react";
import { FaLock, FaRedo, FaMobileAlt } from "react-icons/fa";
import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import ButtonMain from "../../General/ButtonMain";
import { Link, useNavigate } from 'react-router-dom';
import MinimalLeftIcon from "../../../assets/icon/login/minimalLeft";
import { apiUrl, defaultLanguage } from "../../../commons/inFormTypes";
import axios from "axios";
import { ImSpinner8 } from "react-icons/im"; // آیکون اسپینر
import MinimalRightIcon from "../../../assets/icon/login/minimalRight";
import { useTranslation } from "react-i18next";
// تابع تولید کد امنیتی (6 رقمی)
const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const ForgetPassword = () => {
    const { t, i18n } = useTranslation("signup");
    // استیت‌ها
    const [phoneNumber,
        setPhoneNumber] = useState("");
    const [securityCode,
        setSecurityCode] = useState("");
    const [generatedCode, setGeneratedCode] = useState(generateSecurityCode());

    const [loading,
        setLoading] = useState(false); // حالت لودینگ

    const navigate = useNavigate();


    const normalizeDigits = (s = "") =>
        s.replace(/[۰-۹]/g, d => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)]);

    const [snipper, setSnipper] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");





    // استیت خطاها
    const [errors,
        setErrors] = useState({ email: "", securityCode: "" });

    // مدیریت تغییر کد امنیتی
    const handleRefreshCode = () => setGeneratedCode(generateSecurityCode());

    // مدیریت تغییر مقدار شماره موبایل و اعتبارسنجی لحظه‌ای
    const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);

        // اعتبارسنجی لحظه‌ای شماره موبایل
        if (!value) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                email: t('errors.email_required')
            }));
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                email: t("errors.email_invalid")
            }));
        } else {
            setErrors((prevErrors) => ({
                ...prevErrors,
                email: ""
            }));
        }
    };

    // مدیریت تغییر مقدار کد امنیتی و اعتبارسنجی لحظه‌ای
    const handleSecurityCodeChange = (e) => {
        const value = e.target.value;
        setSecurityCode(value);

        // اعتبارسنجی لحظه‌ای کد امنیتی
        if (!value) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                securityCode: t('errors.captcha_required')
            }));
        } else if (value !== generatedCode.toString()) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                securityCode: t('errors.captcha_invalid')
            }));
        } else {
            setErrors((prevErrors) => ({
                ...prevErrors,
                securityCode: ""
            }));
        }
    };

    // مدیریت اعتبارسنجی کلی فرم
    const validateForm = () => {
        const newErrors = {
            email: "",
            securityCode: ""
        };

        if (!email) {
            newErrors.email = t("errors.email_required");
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = t("errors.email_format");
        }

        if (!securityCode) {
            newErrors.securityCode = t('errors.captcha_required');
        } else if (securityCode !== generatedCode.toString()) {
            newErrors.securityCode = t('errors.captcha_invalid');
        }

        setErrors(newErrors);

        // بررسی اگر خطایی وجود نداشته باشد
        return !Object
            .values(newErrors)
            .some((error) => error);
    };

    // مدیریت ارسال فرم
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setLoading(true); setSnipper(true);
        try {
            const normalizedEmail = normalizeDigits(email);
            const normalizedPassword = normalizeDigits(password);
            const response = await axios.post(apiUrl + "send-code-reset-password", {
                email: normalizedEmail

            }, {
                headers: {
                    'X-Frame-Options': 'Deny',
                    'X-Content-Type-Options': "nosniff",
                    'X-XSS-Protection': "1; mode=block",
                    "Referrer-Policy": "same-origin",
                    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
                    "language": defaultLanguage,
                }
            });
            console.log("qqqqq");
            console.log(response);
            if (response.status === 200) {

                setSnipper(false);

                navigate("/verify", {
                    state: { email }
                });
            } else setSnipper(false);
        } catch (error) {
            console.log(error);
            setErrors(prev => ({ ...prev, password: t("errors.invalid_credentials") }));
            setSnipper(false);
        } finally { setLoading(false); }
    };
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
    return (
        <div dir={dir} className="flex justify-between items-center">
            {/* فرم ورود */}
            <form onSubmit={handleSubmit} className={`w-[40%] ${isFA ? "ml-[10%] md:ml-[0%]" : "mr-[10%] md:mr-0"}  xl:w-[100%]`}>
                <div className="flex justify-between items-start">
                    <h1 className="font-IRANYekanExtra text-xl z940:text-lg text-secondColor mb-6">
                        {t('forgetpassword_title')}
                    </h1>
                    <div className="hidden xl:flex items-center mt-1">
                        <Link
                            to="/"
                            className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}>
                            {t('back_to_site')}
                        </Link>
                        {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
                    </div>
                </div>

                {/* فیلد موبایل */}
                <InputWithIcon
                    rtl={isFA}
                    label={t("email")} icon={< FaMobileAlt />} placeholder={t('placeholders.email')} type="email" value={email} onChange={handleEmailChange} width="100%" marginBlock="20px" iconColor="#ced6e3" errorIcon="#dc313d" error={errors.email} // نمایش پیام خطا
                /> {/* کد امنیتی */}
                <div className="flex items-center w-[100%]">
                    {/* فیلد وارد کردن کد */}
                    <InputWithIcon label={t('security_code')}
                        rtl={isFA}
                        icon={< FaLock />} placeholder={t('placeholders.security_code')} type="text" value={securityCode} onChange={handleSecurityCodeChange} maxLength={6} width="50%" marginBlock="0px" iconColor="#ced6e3" errorIcon="#dc313d" error={errors.securityCode} // نمایش پیام خطا
                    /> {/* نمایش کد تولید شده */}
                    <div
                        className={`text-sm font-extrabold text-gray-500 bg-verifyBg h-[40px] w-[30%] rounded-md flex justify-center items-center ${errors.securityCode
                            ? "mt-[10px]"
                            : "mt-[28px]"} 
                        ${isFA ? "mr-4" : "ml-4"}
                        `}>
                        {generatedCode}
                    </div>

                    {/* دکمه رفرش کد */}
                    <button
                        type="button"
                        onClick={handleRefreshCode}
                        className={`px-4 py-2 bg-blue-500 text-black rounded-md ml-2 ${errors.securityCode
                            ? "mt-[10px]"
                            : "mt-[28px]"}`}>
                        <FaRedo color="#ffb921" />
                    </button>
                </div>

                {/* چک‌باکس "مرا به خاطر بسپار" */}
                <div className="hidden xl:flex items-center justify-start mt-4 mb-[-10px]">
                    <p className="text-xs font-IRANYekanMedium ml-2">
                        {t('have_account_q')}
                    </p>
                    <div className="flex items-center">
                        <Link
                            to="/login"
                            className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor">
                            {t("login_link")}
                        </Link>
                        {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
                    </div>
                </div>

                <div className="w-[100%] h-[40px] mt-6">

                    <ButtonMain type="submit" disabled={loading}>
                        {loading
                            ? <ImSpinner8 className="animate-spin" size={16} />
                            : t('sendCode')}
                    </ButtonMain>

                </div>

            </form>

            {/* تصویر سمت چپ */}
            <div className="w-[50%] xl:hidden">
                <div className="flex items-center justify-end mb-2">
                    <p className="text-xs font-IRANYekanMedium ml-2">
                        {t('have_account_q')}
                    </p>
                    <div className="flex items-center">
                        <Link
                            to="/login"
                            className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}>
                            {t('login_link')}
                        </Link>
                        {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
                    </div>
                </div>

                <LoginImg />
                <div className="flex items-center justify-end mt-2">
                    <div className="flex items-center">
                        <Link
                            to="/"
                            className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}>
                            {t('back_to_site')}
                        </Link>
                        {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgetPassword;
