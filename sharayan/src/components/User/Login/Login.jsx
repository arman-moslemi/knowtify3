import { useState } from "react";
import { FaUser, FaLock, FaRedo ,FaChevronLeft } from "react-icons/fa";
import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import ButtonMain from "../../General/ButtonMain";
import { Link } from "react-router-dom";
import MinimalLeftIcon from "../../../assets/icon/login/minimalLeft";
// تابع تولید کد امنیتی (6 رقمی)
const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const Login = () => {
  // استیت‌ها
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState(generateSecurityCode());
  const [rememberMe, setRememberMe] = useState(false); // استیت چک‌باکس

  // استیت خطاها
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    securityCode: "",
  });

  // مدیریت تغییر کد امنیتی
  const handleRefreshCode = () => setGeneratedCode(generateSecurityCode());

  // مدیریت تغییر مقدار ایمیل و اعتبارسنجی لحظه‌ای
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    // اعتبارسنجی لحظه‌ای ایمیل
    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, email: "ایمیل نباید خالی باشد !" }));
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setErrors((prevErrors) => ({ ...prevErrors, email: "فرمت ایمیل معتبر نیست !" }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, email: "" }));
    }
  };

  // مدیریت تغییر مقدار رمز عبور و اعتبارسنجی لحظه‌ای
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    // اعتبارسنجی لحظه‌ای رمز عبور
    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, password: "رمز عبور نباید خالی باشد !" }));
    } else if (value.length < 6) {
      setErrors((prevErrors) => ({ ...prevErrors, password: "رمز عبور باید حداقل 6 کاراکتر باشد !" }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, password: "" }));
    }
  };

  // مدیریت تغییر مقدار کد امنیتی و اعتبارسنجی لحظه‌ای
  const handleSecurityCodeChange = (e) => {
    const value = e.target.value;
    setSecurityCode(value);

    // اعتبارسنجی لحظه‌ای کد امنیتی
    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: "کد امنیتی نباید خالی باشد !" }));
    } else if (value !== generatedCode.toString()) {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: "کد امنیتی اشتباه است !" }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: "" }));
    }
  };

  // مدیریت اعتبارسنجی کلی فرم
  const validateForm = () => {
    const newErrors = {
      email: "",
      password: "",
      securityCode: "",
    };

    if (!email) {
      newErrors.email = "!ایمیل نباید خالی باشد.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "ایمیل نا معتبر";
    }

    if (!password) {
      newErrors.password = "!رمز عبور نباید خالی باشد.";
    } else if (password.length < 6) {
      newErrors.password = "!رمز عبور باید حداقل ۶ کاراکتر باشد.";
    }

    if (!securityCode) {
      newErrors.securityCode = "!کد امنیتی نباید خالی باشد.";
    } else if (securityCode !== generatedCode.toString()) {
      newErrors.securityCode = "!کد امنیتی اشتباه است.";
    }

    setErrors(newErrors);

    // بررسی اگر خطایی وجود نداشته باشد
    return !Object.values(newErrors).some((error) => error);
  };

  // مدیریت ارسال فرم
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("فرم با موفقیت ارسال شد:", { email, password, securityCode });
      // ارسال داده‌ها به سرور یا انجام عملیات دیگر
    }
  };

  return (
    <div className="flex justify-between items-center">
      {/* فرم ورود */}
      <form onSubmit={handleSubmit} className="w-[50%]">
        <h1 className="font-IRANYekanExtra text-xl text-secondColor mb-6">
          ورود به سامانه
        </h1>

        {/* فیلد ایمیل */}
        <InputWithIcon
          label="ایمیل"
          icon={<FaUser />}
          placeholder="ایمیل خود را وارد کنید"
          type="email"
          value={email}
          onChange={handleEmailChange}
          width="300px"
          marginBlock="20px"
          iconColor="#ced6e3"
          errorIcon="#dc313d"
          error={errors.email} // نمایش پیام خطا
        />

        {/* فیلد رمز عبور */}
        <InputWithIcon
          label="رمز عبور"
          icon={<FaLock />}
          placeholder="رمز عبور خود را وارد کنید"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          width="300px"
          marginBlock="20px"
          iconColor="#ced6e3"
          errorIcon="#dc313d"
          error={errors.password} // نمایش پیام خطا
        />

        {/* کد امنیتی */}
        <div className="flex items-center">
          {/* فیلد وارد کردن کد */}
          <InputWithIcon
            label="کد امنیتی"
            icon={<FaLock />}
            placeholder="کد امنیتی"
            type="text"
            value={securityCode}
            onChange={handleSecurityCodeChange}
            maxLength={6}
            width="160px"
            marginBlock="0px"
            iconColor="#ced6e3"
            errorIcon="#dc313d"
            error={errors.securityCode} // نمایش پیام خطا
          />

          {/* نمایش کد تولید شده */}
          <div   className={`text-sm font-extrabold text-gray-500 bg-verifyBg h-[40px] w-[80px] rounded-md flex justify-center items-center ${
                errors.securityCode ? "mt-[10px]" : "mt-[28px]"
              } mr-4`}>
            {generatedCode}
          </div>

          {/* دکمه رفرش کد */}
          <button
            type="button"
            onClick={handleRefreshCode}
            className={`px-4 py-2 bg-blue-500 text-black rounded-md ml-2 ${  errors.securityCode ? "mt-[10px]" : "mt-[28px]"
          }`}
          >
            <FaRedo color="#ffb921" />
          </button>
        </div>

        {/* چک‌باکس "مرا به خاطر بسپار" */}
        <div className="mt-4 flex items-center">
          <input
            type="checkbox"
            id="rememberMe"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label
            htmlFor="rememberMe"
            className="mr-1 text-[12px] font-medium font-IRANYekanNormal text-gray-700"
          >
            مرا به خاطر بسپار
          </label>
        </div>

        <div className="w-[300px] h-[40px] mt-2">
          <ButtonMain type="submit">ورود</ButtonMain>
        </div>
        <div className="flex items-center justify-start mt-2">
            <p className="text-xs font-IRANYekanMedium ml-2">
             رمز عبور خود را فراموش کرده اید ؟
            </p>
          <div className="flex items-center">
          <Link to="/" className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor">
              فراموشی رمز عبور
            </Link>
           <MinimalLeftIcon/>
          </div>
          </div>
      </form>

      {/* تصویر سمت چپ */}
      <div className="w-[50%]">
   
          <div className="flex items-center justify-end mb-2">
            <p className="text-xs font-IRANYekanMedium ml-2">
              حساب کاربری ندارید ؟
            </p>
          <div className="flex items-center">
          <Link to="/" className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor">
              ثبت نام کنید
            </Link>
           <MinimalLeftIcon/>
          </div>
          </div>
      
        <LoginImg />
        <div className="flex items-center justify-end mt-2">
           
          <div className="flex items-center">
          <Link to="/" className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor">
             بازگشت به سایت
            </Link>
           <MinimalLeftIcon/>
          </div>
          </div>
      </div>
    </div>
  );
};

export default Login;

//yasaman