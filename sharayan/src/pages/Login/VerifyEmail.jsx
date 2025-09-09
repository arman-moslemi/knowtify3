import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { FaLock, FaRedo } from "react-icons/fa";
import LoginImg from "../../assets/icon/login/loginImg";
// import { InputWithIcon } from "../General";
import Cookies from 'universal-cookie';
import { InputWithIcon } from "../../components";
// import ButtonMain from "../General/ButtonMain";
import ButtonMain from "../../components/General/ButtonMain";
import { axiosReq } from "../../commons/axiosReq";
import MinimalLeftIcon from "../../assets/icon/login/minimalLeft";
import { ImSpinner8 } from "react-icons/im"; // آیکون اسپینر
// تابع تولید کد امنیتی (6 رقمی)
const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const VerifyEmail = () => {
    const location = useLocation();
    const navigate = useNavigate();
    // استیت‌ها
    const { email, name, phoneNumber, companyName, password } = location.state || {};

    const [verifyCode, setVerifyCode] = useState("");

    const [securityCode, setSecurityCode] = useState("");
    const [generatedCode, setGeneratedCode] = useState(generateSecurityCode());

    const [loading, setLoading] = useState(false); // حالت لودینگ

    // استیت خطاها
    const [errors, setErrors] = useState({
        verifyCode: "",
        securityCode: "",
    });

    // مدیریت تغییر کد امنیتی
    const handleRefreshCode = () => setGeneratedCode(generateSecurityCode());

    // مدیریت تغییر مقدار شماره موبایل و اعتبارسنجی لحظه‌ای
    const handleVerifyChange = (e) => {
        const value = e.target.value;
        setVerifyCode(value);

        // اعتبارسنجی لحظه‌ای شماره موبایل
        if (!value) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                verifyCode: "کد تایید را وارد کنید !",
            }));
        } else {
            setErrors((prevErrors) => ({ ...prevErrors, verifyCode: "" }));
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
                securityCode: "کد امنیتی نباید خالی باشد !",
            }));
        } else if (value !== generatedCode.toString()) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                securityCode: "کد امنیتی اشتباه است !",
            }));
        } else {
            setErrors((prevErrors) => ({ ...prevErrors, securityCode: "" }));
        }
    };

    // مدیریت اعتبارسنجی کلی فرم
    const validateForm = () => {
        const newErrors = {
            verifyCode: "",
            securityCode: "",
        };

        if (!verifyCode) {
            newErrors.verifyCode = "کد تایید را وارد کنید !";
        }

        if (!securityCode) {
            newErrors.securityCode = "کد امنیتی نباید خالی باشد !";
        } else if (securityCode !== generatedCode.toString()) {
            newErrors.securityCode = "کد امنیتی اشتباه است !";
        }

        setErrors(newErrors);

        // بررسی اگر خطایی وجود نداشته باشد
        return !Object.values(newErrors).some((error) => error);
    };

    // مدیریت ارسال فرم
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            setLoading(true);
            try {
                // 1️⃣ ارسال داده‌ها به بک‌اند
                const response = await axiosReq(`verify-email`, "post",
                    {
                        email: email,
                        otp: verifyCode,
                        password: password,
                        phone_number: phoneNumber,
                        full_name: name,
                        company: companyName,
                    }
                );
                console.log("Response from API:");
                console.log(response);

                if (response?.status === 200 || response?.status === 204) {

                    const cookies = new Cookies();

                    // اگر «مرا به خاطر بسپار» روشن باشد، کوکی‌ها ماندگارتر شوند
                    // const cookieOpts = rememberMe
                    //   ? { path: "/", maxAge: 60 * 60 * 24 * 7 } // 7 روز
                    //   : { path: "/" };

                    const token = response.headers.authorization; // مثلا "Bearer xxxxxx"
                    console.log('ok1');
                    console.log(response.headers.authorization);
                    cookies.set("token", token);
                    // cookies.set("email", normalizedEmail, cookieOpts);


                    console.log('okkkkk');

                    navigate("/registration");

                    // const data = response?.data || [];
                    // setData(data);
                }

                // if (!res.ok) throw new Error("خطا در تایید ایمیل");

                // const data = await res.json();
                // console.log("ثبت‌نام کامل شد ✅:", data);

                // 2️⃣ بعد از موفقیت، رفتن به صفحه بعدی (مثلاً تنظیم پسورد یا داشبورد)
                // navigate("/setPassword");

            } catch (err) {
                console.error(err);
                alert("مشکلی پیش آمد، لطفا دوباره تلاش کنید.");
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className="flex justify-between items-center">
            {/* فرم ورود */}
            <form onSubmit={handleSubmit} className="w-[40%] ml-[10%] xl:ml-0 xl:w-[100%]">
                <div className="w-[100%] flex justify-between items-start">
                    <h1 className="font-IRANYekanExtra text-xl z940:text-base text-secondColor mb-6">
                        کد ارسال شده به ایمیل را وارد کنید
                    </h1>
                    <div className="hidden xl:flex items-center mt-1">
                        <Link
                            to="/"
                            className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor"
                        >
                            بازگشت به سایت
                        </Link>
                        <MinimalLeftIcon />
                    </div>
                </div>

                {/* فیلد موبایل */}
                <InputWithIcon
                    label="کد تایید"
                    icon={<FaLock />}
                    placeholder="کد ارسال شده را وارد کنید"
                    type="number"
                    value={verifyCode}
                    onChange={handleVerifyChange}
                    width="100%"
                    marginBlock="20px"
                    iconColor="#ced6e3"
                    errorIcon="#dc313d"
                    error={errors.verifyCode} // نمایش پیام خطا
                />

                {/* کد امنیتی */}
                <div className="flex items-center w-[100%]">
                    {/* فیلد وارد کردن کد */}
                    <InputWithIcon
                        label="کد امنیتی"
                        icon={<FaLock />}
                        placeholder="کد امنیتی"
                        type="text"
                        value={securityCode}
                        onChange={handleSecurityCodeChange}
                        maxLength={6}
                        width="50%"
                        marginBlock="0px"
                        iconColor="#ced6e3"
                        errorIcon="#dc313d"
                        error={errors.securityCode} // نمایش پیام خطا
                    />

                    {/* نمایش کد تولید شده */}
                    <div
                        className={`text-sm font-extrabold text-gray-500 bg-verifyBg h-[40px] w-[30%] rounded-md flex justify-center items-center ${errors.securityCode ? "mt-[10px]" : "mt-[28px]"
                            } mr-4`}
                    >
                        {generatedCode}
                    </div>

                    {/* دکمه رفرش کد */}
                    <button
                        type="button"
                        onClick={handleRefreshCode}
                        className={`px-4 py-2 bg-blue-500 text-black rounded-md ml-2 ${errors.securityCode ? "mt-[10px]" : "mt-[28px]"
                            }`}
                    >
                        <FaRedo color="#ffb921" />
                    </button>
                </div>

                <div className="hidden xl:flex w-[100%] items-center justify-start mt-5 ">
                    <p className="text-xs font-IRANYekanMedium ml-2">
                        حساب کاربری ندارید ؟
                    </p>
                    <div className="flex items-center">
                        <Link
                            to="/signup"
                            className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor"
                        >
                            ثبت نام کنید
                        </Link>
                        <MinimalLeftIcon />
                    </div>
                </div>

                <div className="w-[100%] h-[40px] mt-4">

                    <ButtonMain type="submit" disabled={loading}>
                        {loading ? <ImSpinner8 className="animate-spin" size={16} /> : "ورود"}
                    </ButtonMain>

                </div>
            </form>

            {/* تصویر سمت چپ */}
            <div className="w-[50%] xl:hidden">
                <div className="flex items-center justify-end mb-2">
                    <p className="text-xs font-IRANYekanMedium ml-2">
                        حساب کاربری ندارید ؟
                    </p>
                    <div className="flex items-center">
                        <Link
                            to="/signup"
                            className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor"
                        >
                            ثبت نام کنید
                        </Link>
                        <MinimalLeftIcon />
                    </div>
                </div>

                <LoginImg />
                <div className="flex items-center justify-end mt-2">
                    <div className="flex items-center">
                        <Link
                            to="/"
                            className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor"
                        >
                            بازگشت به سایت
                        </Link>
                        <MinimalLeftIcon />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerifyEmail;