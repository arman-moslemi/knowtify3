import { useState } from "react";
import { FaLock, FaRedo } from "react-icons/fa";
import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import ButtonMain from "../../General/ButtonMain";
import { Link } from "react-router-dom";
import MinimalLeftIcon from "../../../assets/icon/login/minimalLeft";
import { ImSpinner8 } from "react-icons/im"; // آیکون اسپینر
// تابع تولید کد امنیتی (6 رقمی)
import MinimalRightIcon from "../../../assets/icon/login/minimalRight";
import { useTranslation } from "react-i18next";
const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const VerifyForm = () => {
  const { t, i18n } = useTranslation("signup");
  // استیت‌ها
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
        verifyCode: t('errors.enterVerification'),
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
        securityCode: t('errors.captcha_required'),
      }));
    } else if (value !== generatedCode.toString()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        securityCode: t('errors.captcha_invalid'),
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
      newErrors.verifyCode = t('errors.enterVerification');
    }

    if (!securityCode) {
      newErrors.securityCode = t('errors.captcha_required');
    } else if (securityCode !== generatedCode.toString()) {
      newErrors.securityCode = t('errors.captcha_invalid');
    }

    setErrors(newErrors);

    // بررسی اگر خطایی وجود نداشته باشد
    return !Object.values(newErrors).some((error) => error);
  };

  // مدیریت ارسال فرم
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      setLoading(true); // فعال کردن لودینگ

      // شبیه‌سازی عملیات ارسال (به عنوان مثال: تماس با سرور)
      setTimeout(() => {
        console.log(t('errors.submitSuccessful'), { verifyCode, securityCode });
        setLoading(false); // غیرفعال کردن لودینگ
      }, 2000); // شبیه‌سازی تاخیر 2 ثانیه
    }
  };
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";
  return (
    <div dir={dir} className="flex justify-between items-center">
      {/* فرم ورود */}
      <form onSubmit={handleSubmit} className="w-[40%] ml-[10%] xl:ml-0 xl:w-[100%]">
        <div className="w-[100%] flex justify-between items-start">
        <h1 className="font-IRANYekanExtra text-xl z940:text-base text-secondColor mb-6">
          {t('setPass')}
        </h1>
        <div className="hidden xl:flex items-center mt-1">
            <Link
              to="/"
              className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}
            >
              {t('back_to_site')}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
          </div>
        </div>

        {/* فیلد موبایل */}
        <InputWithIcon
          label={t('verifyCode')}
          icon={<FaLock />}
          placeholder={t('setPass')}
          rtl={isFA}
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
          rtl={isFA}
            label={t('security_code')}
            icon={<FaLock />}
            placeholder={t('placeholders.security_code')}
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
            className={`text-sm font-extrabold text-gray-500 bg-verifyBg h-[40px] w-[30%] rounded-md flex justify-center items-center ${
              errors.securityCode ? "mt-[10px]" : "mt-[28px]"
            } ${isFA ? "mr-4" : "ml-4" }`}
          >
            {generatedCode}
          </div>

          {/* دکمه رفرش کد */}
          <button
            type="button"
            onClick={handleRefreshCode}
            className={`px-4 py-2 bg-blue-500 text-black rounded-md ml-2 ${
              errors.securityCode ? "mt-[10px]" : "mt-[28px]"
            }`}
          >
            <FaRedo color="#ffb921" />
          </button>
        </div>

        <div className="hidden xl:flex w-[100%] items-center justify-start mt-5 ">
          <p className="text-xs font-IRANYekanMedium ml-2">
            {t('havnt_account')}
          </p>
          <div className="flex items-center">
            <Link
              to="/signup"
              className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}>
                                       
             {t('register')}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
          </div>
        </div>

        <div className="w-[100%] h-[40px] mt-4">
          <Link to="/setPassword">
          <ButtonMain type="submit" disabled={loading}>
            {loading ? <ImSpinner8 className="animate-spin" size={16} /> : t('login')}
          </ButtonMain>
          </Link>
        </div>
      </form>

      {/* تصویر سمت چپ */}
      <div className="w-[50%] xl:hidden">
        <div className="flex items-center justify-end mb-2">
          <p className="text-xs font-IRANYekanMedium ml-2">
            {t('havnt_account')}
          </p>
          <div className="flex items-center">
            <Link
              to="/signup"
              className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}>
                                     
            {t('register')}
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

export default VerifyForm;
