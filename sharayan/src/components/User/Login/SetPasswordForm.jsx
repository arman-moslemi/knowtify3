import { useState } from "react";
import {  FaLock, FaRedo } from "react-icons/fa";
import { ImSpinner8 } from "react-icons/im"; // آیکون اسپینر
import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import ButtonMain from "../../General/ButtonMain";
import { Link } from "react-router-dom";
import MinimalLeftIcon from "../../../assets/icon/login/minimalLeft";

const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const SetPasswordForm = () => {
  const [checkPassword, setCheckPassword] = useState("");
  const [password, setPassword] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState(generateSecurityCode());
  const [loading, setLoading] = useState(false);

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
      setErrors((prevErrors) => ({ ...prevErrors, password: "رمز عبور نباید خالی باشد !" }));
    } else if (value.length < 6) {
      setErrors((prevErrors) => ({ ...prevErrors, password: "رمز عبور باید حداقل 6 کاراکتر باشد !" }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, password: "" }));
    }
  };
  const handleCheckPasswordChange = (e) => {
    const value = e.target.value;
    setCheckPassword(value);
  
    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: "رمز عبور نباید خالی باشد !" }));
    } else if (value.length < 6) {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: "رمز عبور باید حداقل 6 کاراکتر باشد !" }));
    } else if (value !== password) {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: "رمز عبور و تکرار آن یکسان نیستند !" }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: "" }));
    }
  };
  
  const handleSecurityCodeChange = (e) => {
    const value = e.target.value;
    setSecurityCode(value);

    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: "کد امنیتی نباید خالی باشد !" }));
    } else if (value !== generatedCode.toString()) {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: "کد امنیتی اشتباه است !" }));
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
      newErrors.password = "!رمز عبور نباید خالی باشد";
    } else if (password.length < 6) {
      newErrors.password = "!رمز عبور باید حداقل ۶ کاراکتر باشد";
    }
  
    if (!checkPassword) {
      newErrors.checkPassword = "!تکرار رمز عبور نباید خالی باشد";
    } else if (checkPassword.length < 6) {
      newErrors.checkPassword = "!تکرار رمز عبور باید حداقل ۶ کاراکتر باشد";
    } else if (password !== checkPassword) {
      newErrors.checkPassword = "!رمز عبور و تکرار آن یکسان نیستند";
    }
  
    if (!securityCode) {
      newErrors.securityCode = "!کد امنیتی نباید خالی باشد";
    } else if (securityCode !== generatedCode.toString()) {
      newErrors.securityCode = "!کد امنیتی اشتباه است";
    }
  
    setErrors(newErrors);
  
    return !Object.values(newErrors).some((error) => error);
  };
  

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      setTimeout(() => {
        console.log("فرم با موفقیت ارسال شد:", { password, checkPassword, securityCode });
        setLoading(false);
      }, 2000);
    }
  };

  return (
    <div className="flex justify-between items-center">
      <form onSubmit={handleSubmit} className="w-[40%] ml-[10%] xl:w-[100%] xl:ml-0">
        <div className="w-[100%] flex justify-between items-start">
        <h1 className="font-IRANYekanExtra text-xl text-secondColor mb-6">
          رمز عبور جدید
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

        <InputWithIcon
          label="رمز عبور"
          icon={<FaLock />}
          placeholder="رمز عبور خود را وارد کنید"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          width="100%"
          marginBlock="20px"
          iconColor="#ced6e3"
          errorIcon="#dc313d"
          error={errors.password}
        />

        <InputWithIcon
          label="تکرار رمز عبور"
          icon={<FaLock />}
          placeholder="رمز عبور خود را مجددا وارد کنید"
          type="password"
          value={checkPassword}
          onChange={handleCheckPasswordChange}
          width="100%"
          marginBlock="20px"
          iconColor="#ced6e3"
          errorIcon="#dc313d"
          error={errors.checkPassword}
        />

        <div className="flex items-center w-[100%]">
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
            error={errors.securityCode}
          />

          <div className={`text-sm font-extrabold text-gray-500 bg-verifyBg h-[40px] w-[30%] rounded-md flex justify-center items-center ${
                errors.securityCode ? "mt-[10px]" : "mt-[28px]"
              } mr-4`}>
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

export default SetPasswordForm;
