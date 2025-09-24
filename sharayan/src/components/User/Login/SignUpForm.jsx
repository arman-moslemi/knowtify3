import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ⬅️ add this
import { FaUser, FaLock, FaRedo } from "react-icons/fa";
import { ImSpinner8 } from "react-icons/im"; // آیکون اسپینر
import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";


import ButtonMain from "../../General/ButtonMain";
import { Link } from "react-router-dom";
import { axiosReq } from "../../../commons/axiosReq";
import MinimalLeftIcon from "../../../assets/icon/login/minimalLeft";
import MinimalRightIcon from "../../../assets/icon/login/minimalRight";
import { useTranslation } from "react-i18next";


const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const SignUpForm = () => {
  const { t, i18n } = useTranslation("signup");

  const navigate = useNavigate(); // ⬅️ to redirect user
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [password, setPassword] = useState("");

  const [checkPassword, setCheckPassword] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState(generateSecurityCode());
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    companyName: "",
    password: "",
    checkPassword: "",
    securityCode: "",
  });

  const handleRefreshCode = () => setGeneratedCode(generateSecurityCode());

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, email: t("errors.email_required") }));
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setErrors((prevErrors) => ({ ...prevErrors, email: t("errors.email_invalid") }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, email: "" }));
    }
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);

    if (!value) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        name: t("errors.name_required")
      }))
    }
    else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        name: ""
      }))
    }
  }
  const handleCompanyNameChange = (e) => {
    const value = e.target.value;
    setCompanyName(value);

    if (!value) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        companyName: t("errors.company_required")
      }))
    }
    else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        companyName: ""
      }))
    }
  }
  const handlePhoneNumberChange = (e) => {
    const value = e.target.value;
    setPhoneNumber(value);

    // اعتبارسنجی لحظه‌ای شماره موبایل
    if (!value) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        phoneNumber: t("errors.phone_required")
      }));
    } else if (!/^0[0-9]{10}$/.test(value)) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        phoneNumber: t("errors.phone_format")
      }));
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        phoneNumber: ""
      }));
    }
  };
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, password: t("errors.password_required") }));
    } else if (value.length < 6) {
      setErrors((prevErrors) => ({ ...prevErrors, password: t("errors.password_min") }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, password: "" }));
    }
  };

  const handleSecurityCodeChange = (e) => {
    const value = e.target.value;
    setSecurityCode(value);

    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: t("errors.captcha_required") }));
    } else if (value !== generatedCode.toString()) {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: t("errors.captcha_invalid") }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, securityCode: "" }));
    }
  };
  const handleCheckPasswordChange = (e) => {
    const value = e.target.value;
    setCheckPassword(value);

    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: t("errors.password_required") }));
    } else if (value.length < 6) {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: t("errors.confirm_min") }));
    } else if (value !== password) {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: t("errors.confirm_mismatch") }));
    } else {
      setErrors((prevErrors) => ({ ...prevErrors, checkPassword: "" }));
    }
  };
  const validateForm = () => {
    const newErrors = {
      name: "",
      phoneNumber: "",
      email: "",
      companyName: "",
      password: "",
      checkPassword: "",
      securityCode: "",
    };
    if (!phoneNumber) {
      newErrors.phoneNumber = t("errors.phone_required");
    } else if (!/^0[0-9]{10}$/.test(phoneNumber)) {
      newErrors.phoneNumber = t("errors.phone_format");
    }
    if (!email) {
      newErrors.email = t("errors.email_required");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = t("errors.email_invalid");
    }

    if (!password) {
      newErrors.password = t("errors.password_required");
    } else if (password.length < 6) {
      newErrors.password = t("errors.password_min");
    }

    if (!checkPassword) {
      newErrors.checkPassword = t("errors.confirm_required");
    } else if (checkPassword.length < 6) {
      newErrors.checkPassword = t("errors.confirm_min");
    } else if (password !== checkPassword) {
      newErrors.checkPassword = t("errors.confirm_mismatch");
    }
    if (!securityCode) {
      newErrors.securityCode = t("errors.captcha_required");
    } else if (securityCode !== generatedCode.toString()) {
      newErrors.securityCode = t("errors.captcha_invalid");
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some((error) => error);
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      try {
        // 1️⃣ Send email to backend
        const response = await axiosReq(`sign-up`, "post",
          {
            email: email,
          }
        );
        console.log("Response from API:");
        console.log(response);

        if (response?.status === 200 || response?.status === 204) {


          navigate("/verifyEmail", {
            state: { email, name, phoneNumber, companyName, password }
          });

          // const data = response?.data || [];
          // setData(data);
        }

      }

      // if (!res.ok) throw new Error("Failed to send email");

      // 2️⃣ Navigate with the rest of data


      catch (err) {
        console.error(t("errors.sendFail"), err);
        alert(t("errors.generic"));
      } finally {
        setLoading(false);
      }
    }
  };
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";
  return (
    <div dir={dir} className="flex justify-between items-center">
      <form onSubmit={handleSubmit} className="w-[60%] xl:w-[100%]">
        <div className="w-[100%] flex justify-between items-start">
          <h1 className="font-IRANYekanExtra text-xl text-secondColor mb-3">
            {t("signup_title")}
          </h1>
          <div className="hidden xl:flex items-center mb-3 mt-1">
            <Link
              to="/"
              className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor"
            >
              {t("back_to_site")}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}

          </div>
        </div>
        <div className="flex flex-wrap justify-between">
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={
                <>
                  {t("name")}
                  <span className="text-red">*</span>
                </>
              }
              icon={<FaUser />}
              placeholder={t("name")}
              type="text"
              value={name}
              onChange={handleNameChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.name}
              rtl={isFA}
            /></div>
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={
                <>
                  {t("phone")}
                  <span className="text-red">*</span>
                </>
              }
              icon={<FaLock />}
              placeholder={t("phone")}
              type="number"
              value={phoneNumber}
              onChange={handlePhoneNumberChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.phoneNumber}
              rtl={isFA}
            /></div>
        </div>
        <div className="flex flex-wrap justify-between">
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={
                <>
                  {t('email')}
                  <span className="text-red">*</span>
                </>
              }
              icon={<FaUser />}
              placeholder={t('email')}
              type="email"
              value={email}
              onChange={handleEmailChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.email}
              rtl={isFA}
            /></div>
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={t("company")}
              icon={<FaLock />}
              placeholder={t("company")}
              type="text"
              value={companyName}
              onChange={handleCompanyNameChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.companyName}
              rtl={isFA}
            /></div>
        </div>
        <div className="flex flex-wrap justify-between">
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={
                <>
                  {t('password')}
                  <span className="text-red">*</span>
                </>
              }
              icon={<FaUser />}
              placeholder={t('password')}
              type="password"
              value={password}
              onChange={handlePasswordChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.password}
              rtl={isFA}
            /></div>
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={
                <>
                  {t('confirm_password')}
                  <span className="text-red">*</span>
                </>
              }
              icon={<FaLock />}
              placeholder={t('confirm_password')}
              type="password"
              value={checkPassword}
              onChange={handleCheckPasswordChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.checkPassword}
              rtl={isFA}
            /></div>
        </div>
        <div className="flex w-[100%] flex-col justify-center items-center">
          <div className="flex w-[60%] xl:w-[80%] xl:z940:w-[100%] items-center ">
            <InputWithIcon
              label={t('security_code')}
              icon={<FaLock />}
              placeholder={t('security_code')}
              type="text"
              value={securityCode}
              onChange={handleSecurityCodeChange}
              maxLength={6}
              width="50%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.securityCode}
              rtl={isFA}
            />

            <div className={`${isFA ? "mr-2" : "ml-4"} text-sm font-extrabold text-gray-500 bg-verifyBg h-[40px] w-[30%] rounded-md flex justify-center items-center ${errors.securityCode ? "mt-[10px]" : "mt-[28px]"
              } `}>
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

          <div className="hidden xl:flex w-[60%] xl:w-[80%] xl:z940:w-[100%] items-center justify-start mb-1 mt-2">
            <p className="text-xs font-IRANYekanMedium ml-2">
              {t("have_account_q")}
            </p>
            <div className="flex items-center">
              <Link
                to="/login"
                className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}
              >
                {t("login_link")}

              </Link>
              {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}

            </div>
          </div>

          <div className="w-[60%] xl:w-[80%] xl:z940:w-[100%] h-[40px] mt-4">
            <ButtonMain type="submit" disabled={loading}>
              {loading ? <ImSpinner8 className="animate-spin" size={16} /> : t('signup_btn')}
            </ButtonMain>
          </div>
        </div>
      </form>

      <div className="w-[40%] xl:hidden">
        <div className="flex items-center justify-end mb-2">
          <p className="text-xs font-IRANYekanMedium ml-2">
            {t('have_account_q')}
          </p>
          <div className="flex items-center">
            <Link
              to="/login"
              className={`text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor ${isFA ? "ml-2" : "mr-2"}`}
            >
              {t("login_link")}

            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}

          </div>
        </div>

        <LoginImg style={{ width: '100%' }} />
        <div className="flex items-center justify-end mt-2">
          <div className="flex items-center">
            <Link
              to="/"
              className={`text-xs font-IRANYekanBold ${isFA ? "ml-2" : "mr-2"} pb-1 text-mainColor border-b border-dashed border-mainColor`}
            >
              {t("back_to_site")}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}

          </div>
        </div>
      </div>



    </div>
  );
};

export default SignUpForm;
