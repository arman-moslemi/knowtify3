import { useState } from "react";
import { FaLock, FaRedo } from "react-icons/fa";
import { ImSpinner8 } from "react-icons/im"; // آیکون اسپینر
import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import ButtonMain from "../../General/ButtonMain";
import { MainModal } from "../../../components";
import MinimalLeftIcon from "../../../assets/icon/login/minimalLeft";
import MinimalRightIcon from "../../../assets/icon/login/minimalRight";
import { useTranslation } from "react-i18next";

import { useLocation, useNavigate, Link } from "react-router-dom";
import { axiosReq } from "../../../commons/axiosReq";
const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const SetPasswordForm = () => {
  const { t, i18n } = useTranslation("signup");
  const [checkPassword, setCheckPassword] = useState("");
  const [password, setPassword] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState(generateSecurityCode());
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  // استیت‌ها
  const { email, } = location.state || {};

  const [errors, setErrors] = useState({
    password: "",
    checkPassword: "",
    securityCode: "",
  });

  const handleRefreshCode = () => setGeneratedCode(generateSecurityCode());



  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, password: t('errors.password_required') }));
    } else if (value.length < 6) {
      setErrors((prevErrors) => ({ ...prevErrors, password: t('errors.password_min') }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, password: "" }));
    }
  };
  const handleCheckPasswordChange = (e) => {
    const value = e.target.value;
    setCheckPassword(value);

    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: t('errors.password_required') }));
    } else if (value.length < 6) {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: t('errors.confirm_min') }));
    } else if (value !== password) {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: t('errors.confirm_mismatch') }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: "" }));
    }
  };

  const handleSecurityCodeChange = (e) => {
    const value = e.target.value;
    setSecurityCode(value);

    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: t('errors.captcha_required') }));
    } else if (value !== generatedCode.toString()) {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: t('errors.captcha_invalid') }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      password: "",
      checkPassword: "",
      securityCode: "",
    };

    if (!password) {
      newErrors.password = t('errors.password_required');
    } else if (password.length < 6) {
      newErrors.password = t('errors.password_min');
    }

    if (!checkPassword) {
      newErrors.checkPassword = t('errors.confirm_required');
    } else if (checkPassword.length < 6) {
      newErrors.checkPassword = t('errors.password_min');
    } else if (password !== checkPassword) {
      newErrors.checkPassword = t('errors.confirm_mismatch');
    }

    if (!securityCode) {
      newErrors.securityCode = t('errors.captcha_required');
    } else if (securityCode !== generatedCode.toString()) {
      newErrors.securityCode = t('errors.captcha_invalid');
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some((error) => error);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        // 1️⃣ ارسال داده‌ها به بک‌اند
        const response = await axiosReq(`reset-password`, "post",
          {
            email: email,
            password: password,
          }
        );
        console.log("Response from API:");
        console.log(response);

        if (response?.status === 200 || response?.status === 204) {



          console.log('okkkkk');

          setShowModal(true);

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
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";
  return (
    <div dir={dir} className="flex justify-between items-center">
      <form onSubmit={handleSubmit} className={`w-[40%] ${isFA ? "ml-[10%]" : "mr-[10%"}  xl:w-[100%] xl:ml-0`}>
        <div className="w-[100%] flex justify-between items-start">
          <h1 className="font-IRANYekanExtra text-xl text-secondColor mb-6">
            {t('newPassword')}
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

        <InputWithIcon
          label={t('newPassword')}
          icon={<FaLock />}
          placeholder={t('password')}
          type="password"
          value={password}
          onChange={handlePasswordChange}
          width="100%"
          marginBlock="20px"
          iconColor="#ced6e3"
          errorIcon="#dc313d"
          error={errors.password}
          rtl={isFA}
        />

        <InputWithIcon
          label={t('newPasswordAgain')}
          icon={<FaLock />}
          placeholder={t('placeholders.password')}
          type="password"
          value={checkPassword}
          onChange={handleCheckPasswordChange}
          width="100%"
          marginBlock="20px"
          iconColor="#ced6e3"
          errorIcon="#dc313d"
          error={errors.checkPassword}
          rtl={isFA}
        />

        <div className="flex items-center w-[100%]">
          <InputWithIcon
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
            error={errors.securityCode}
            rtl={isFA}
          />

          <div className={`text-sm font-extrabold text-gray-500 bg-verifyBg h-[40px] w-[30%] rounded-md flex justify-center items-center ${errors.securityCode ? "mt-[10px]" : "mt-[28px]"
            } ${isFA ? "mr-4" : "ml-4"}`}>
            {generatedCode}
          </div>

          <button
            type="button"
            onClick={handleRefreshCode}
            className={`px-4 py-2 bg-blue-500 text-black rounded-md ml-2 ${errors.securityCode ? "mt-[10px]" : "mt-[28px]"}`}
          >
            <FaRedo color="#ffb921" />
          </button>
        </div>

        <div className="hidden xl:flex w-[100%] items-center justify-start mt-5">
          <p className="text-xs font-IRANYekanMedium ml-2">
            {t('havnt_account')}
          </p>
          <div className="flex items-center">
            <Link
              to="/signup"
              className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}
            >
              {t('register')}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
          </div>
        </div>

        <div className="w-[100%] h-[40px] mt-4">
          <ButtonMain type="submit" disabled={loading}>
            {loading ? <ImSpinner8 className="animate-spin" size={16} /> : t('login')}
          </ButtonMain>
        </div>
      </form>

      <div className="w-[50%] xl:hidden">
        <div className="flex items-center justify-end mb-2">
          <p className="text-xs font-IRANYekanMedium ml-2">
            {t('havnt_account')}
          </p>
          <div className="flex items-center">
            <Link
              to="/signup"
              className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}
            >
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
              className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}
            >
              {t('back_to_site')}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
          </div>
        </div>
      </div>
      {showModal && (
        <MainModal
          w={"22%"}
          title={""}
          setShowModal={setShowModal}
          buttonName={null}>
          <div className="text-center">
            <p className="text-center text-black text-[17px] font-IRANYekanBold my-4">
              {t('Success.pas_modal_title')}
            </p>


            <div className="flex justify-center space-x-4">
              <button
                onClick={() => { setShowModal(false); navigate("/login"); }}
                className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                {t('Success.modal_button')}
              </button>

            </div>
          </div>
        </MainModal>
      )
      }

    </div>
  );
};

export default SetPasswordForm;
