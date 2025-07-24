import {useState} from "react";
import { FaLock, FaRedo, FaMobileAlt} from "react-icons/fa";
import LoginImg from "../../../assets/icon/login/loginImg";
import {InputWithIcon} from "../../General";
import ButtonMain from "../../General/ButtonMain";
import {Link} from "react-router-dom";
import MinimalLeftIcon from "../../../assets/icon/login/minimalLeft";
import {ImSpinner8} from "react-icons/im"; // آیکون اسپینر
// تابع تولید کد امنیتی (6 رقمی)
const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const ForgetPassword = () => {
    // استیت‌ها
    const [phoneNumber,
        setPhoneNumber] = useState("");
    const [securityCode,
        setSecurityCode] = useState("");
    const [generatedCode,
        setGeneratedCode] = useState(generateSecurityCode());

    const [loading,
        setLoading] = useState(false); // حالت لودینگ

    // استیت خطاها
    const [errors,
        setErrors] = useState({phoneNumber: "", securityCode: ""});

    // مدیریت تغییر کد امنیتی
    const handleRefreshCode = () => setGeneratedCode(generateSecurityCode());

    // مدیریت تغییر مقدار شماره موبایل و اعتبارسنجی لحظه‌ای
    const handlePhoneNumberChange = (e) => {
        const value = e.target.value;
        setPhoneNumber(value);

        // اعتبارسنجی لحظه‌ای شماره موبایل
        if (!value) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                phoneNumber: "شماره موبایل نباید خالی باشد !"
            }));
        } else if (!/^0[0-9]{10}$/.test(value)) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                phoneNumber: "شماره موبایل باید با 0 شروع شده و 11 رقم باشد !"
            }));
        } else {
            setErrors((prevErrors) => ({
                ...prevErrors,
                phoneNumber: ""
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
                securityCode: "کد امنیتی نباید خالی باشد !"
            }));
        } else if (value !== generatedCode.toString()) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                securityCode: "کد امنیتی اشتباه است !"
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
            phoneNumber: "",
            securityCode: ""
        };

        if (!phoneNumber) {
            newErrors.phoneNumber = "شماره موبایل نباید خالی باشد !";
        } else if (!/^0[0-9]{10}$/.test(phoneNumber)) {
            newErrors.phoneNumber = "شماره موبایل باید با 0 شروع شده و 11 رقم باشد !";
        }

        if (!securityCode) {
            newErrors.securityCode = "کد امنیتی نباید خالی باشد !";
        } else if (securityCode !== generatedCode.toString()) {
            newErrors.securityCode = "کد امنیتی اشتباه است !";
        }

        setErrors(newErrors);

        // بررسی اگر خطایی وجود نداشته باشد
        return !Object
            .values(newErrors)
            .some((error) => error);
    };

    // مدیریت ارسال فرم
    const handleSubmit = async(e) => {
        e.preventDefault();

        if (validateForm()) {
            setLoading(true); // فعال کردن لودینگ

            try {
                // شبیه‌سازی عملیات ارسال
                setTimeout(() => {
                    console.log("فرم با موفقیت ارسال شد:", {phoneNumber, securityCode});
                    setLoading(false); // غیرفعال کردن لودینگ
                }, 2000);
            } catch (error) {
                console.error("خطا در ارسال فرم:", error);
                setLoading(false); // غیرفعال کردن لودینگ حتی در صورت بروز خطا
            }
        }
    };

    return (
        <div className="flex justify-between items-center">
            {/* فرم ورود */}
            <form onSubmit={handleSubmit} className="w-[40%] ml-[10%] xl:w-[100%]">
                <div className="flex justify-between items-start">
                <h1 className="font-IRANYekanExtra text-xl z940:text-lg text-secondColor mb-6">
                    فراموشی رمز عبور
                </h1>
                <div className="hidden xl:flex items-center mt-1">
                        <Link
                            to="/"
                            className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor">
                            بازگشت به سایت
                        </Link>
                        <MinimalLeftIcon/>
                    </div>
                </div>

                {/* فیلد موبایل */}
                <InputWithIcon label="شماره موبایل" icon={< FaMobileAlt />} placeholder="شماره موبایل خود را وارد کنید" type="number" value={phoneNumber} onChange={handlePhoneNumberChange} width="100%" marginBlock="20px" iconColor="#ced6e3" errorIcon="#dc313d" error={errors.phoneNumber} // نمایش پیام خطا
                /> {/* کد امنیتی */}
                <div className="flex items-center w-[100%]">
                    {/* فیلد وارد کردن کد */}
                    <InputWithIcon label="کد امنیتی" icon={< FaLock />} placeholder="کد امنیتی" type="text" value={securityCode} onChange={handleSecurityCodeChange} maxLength={6} width="50%" marginBlock="0px" iconColor="#ced6e3" errorIcon="#dc313d" error={errors.securityCode} // نمایش پیام خطا
                    /> {/* نمایش کد تولید شده */}
                    <div
                        className={`text-sm font-extrabold text-gray-500 bg-verifyBg h-[40px] w-[30%] rounded-md flex justify-center items-center ${errors.securityCode
                        ? "mt-[10px]"
                        : "mt-[28px]"} mr-4`}>
                        {generatedCode}
                    </div>

                    {/* دکمه رفرش کد */}
                    <button
                        type="button"
                        onClick={handleRefreshCode}
                        className={`px-4 py-2 bg-blue-500 text-black rounded-md ml-2 ${errors.securityCode
                        ? "mt-[10px]"
                        : "mt-[28px]"}`}>
                        <FaRedo color="#ffb921"/>
                    </button>
                </div>

                {/* چک‌باکس "مرا به خاطر بسپار" */}
                <div className="hidden xl:flex items-center justify-start mt-4 mb-[-10px]">
                    <p className="text-xs font-IRANYekanMedium ml-2">
                        حساب کاربری دارید ؟
                    </p>
                    <div className="flex items-center">
                        <Link
                            to="/login"
                            className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor">
                            وارد شوید
                        </Link>
                        <MinimalLeftIcon/>
                    </div>
                </div>

                <div className="w-[100%] h-[40px] mt-6">
                    <Link to="/verify">
                    <ButtonMain type="submit" disabled={loading}>
                        {loading
                            ? <ImSpinner8 className="animate-spin" size={16}/>
                            : "ارسال کد تایید"}
                    </ButtonMain>
                    </Link>
                </div>

            </form>

            {/* تصویر سمت چپ */}
            <div className="w-[50%] xl:hidden">
                <div className="flex items-center justify-end mb-2">
                    <p className="text-xs font-IRANYekanMedium ml-2">
                        حساب کاربری دارید ؟
                    </p>
                    <div className="flex items-center">
                        <Link
                            to="/login"
                            className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor">
                            وارد شوید
                        </Link>
                        <MinimalLeftIcon/>
                    </div>
                </div>

                <LoginImg/>
                <div className="flex items-center justify-end mt-2">
                    <div className="flex items-center">
                        <Link
                            to="/"
                            className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor">
                            بازگشت به سایت
                        </Link>
                        <MinimalLeftIcon/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgetPassword;
