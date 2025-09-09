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

const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const SignUpForm = () => {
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
      setErrors((prevErrors) => ({ ...prevErrors, email: "ایمیل نباید خالی باشد !" }));
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setErrors((prevErrors) => ({ ...prevErrors, email: "فرمت ایمیل معتبر نیست !" }));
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
        name: "نام و نام خانوادگی نباید خالی باشد !"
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
        companyName: "نام و نام خانوادگی نباید خالی باشد !"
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
      newErrors.phoneNumber = "شماره موبایل نباید خالی باشد !";
    } else if (!/^0[0-9]{10}$/.test(phoneNumber)) {
      newErrors.phoneNumber = "شماره موبایل باید با 0 شروع شده و 11 رقم باشد !";
    }
    if (!email) {
      newErrors.email = "!ایمیل نباید خالی باشد.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "ایمیل نا معتبر";
    }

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
      newErrors.securityCode = "!کد امنیتی نباید خالی باشد.";
    } else if (securityCode !== generatedCode.toString()) {
      newErrors.securityCode = "!کد امنیتی اشتباه است.";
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
        console.error("خطا در ارسال ایمیل:", err);
        alert("مشکلی پیش آمده. لطفا دوباره تلاش کنید.");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="flex justify-between items-center">
      <form onSubmit={handleSubmit} className="w-[60%] xl:w-[100%]">
        <div className="w-[100%] flex justify-between items-start">
          <h1 className="font-IRANYekanExtra text-xl text-secondColor mb-3">
            ثبت نام در سامانه
          </h1>
          <div className="hidden xl:flex items-center mb-3 mt-1">
            <Link
              to="/"
              className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor"
            >
              بازگشت به سایت
            </Link>
            <MinimalLeftIcon />
          </div>
        </div>
        <div className="flex flex-wrap justify-between">
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={
                <>
                  نام و نام خانوادگی <span className="text-red">*</span>
                </>
              }
              icon={<FaUser />}
              placeholder="نام و نام خانوادگی"
              type="text"
              value={name}
              onChange={handleNameChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.name}
            /></div>
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={
                <>
                  شماره تماس <span className="text-red">*</span>
                </>
              }
              icon={<FaLock />}
              placeholder="شماره تماس"
              type="number"
              value={phoneNumber}
              onChange={handlePhoneNumberChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.phoneNumber}
            /></div>
        </div>
        <div className="flex flex-wrap justify-between">
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={
                <>
                  ایمیل <span className="text-red">*</span>
                </>
              }
              icon={<FaUser />}
              placeholder="ایمیل"
              type="email"
              value={email}
              onChange={handleEmailChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.email}
            /></div>
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label="نام شرکت"
              icon={<FaLock />}
              placeholder="نام شرکت"
              type="text"
              value={companyName}
              onChange={handleCompanyNameChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.companyName}
            /></div>
        </div>
        <div className="flex flex-wrap justify-between">
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={
                <>
                  رمز عبور <span className="text-red">*</span>
                </>
              }
              icon={<FaUser />}
              placeholder="رمز عبور"
              type="password"
              value={password}
              onChange={handlePasswordChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.password}
            /></div>
          <div className="w-[49%] z940:w-[100%]">
            <InputWithIcon
              label={
                <>
                  تکرار رمز عبور <span className="text-red">*</span>
                </>
              }
              icon={<FaLock />}
              placeholder="تکرار رمز عبور"
              type="password"
              value={checkPassword}
              onChange={handleCheckPasswordChange}
              width="100%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.checkPassword}
            /></div>
        </div>
        <div className="flex w-[100%] flex-col justify-center items-center">
          <div className="flex w-[60%] xl:w-[80%] xl:z940:w-[100%] items-center ">
            <InputWithIcon
              label="کد امنیتی"
              icon={<FaLock />}
              placeholder="کد امنیتی"
              type="text"
              value={securityCode}
              onChange={handleSecurityCodeChange}
              maxLength={6}
              width="50%"
              marginBlock="10px"
              iconColor="#ced6e3"
              errorIcon="#dc313d"
              error={errors.securityCode}
            />

            <div className={`text-sm font-extrabold text-gray-500 bg-verifyBg h-[40px] w-[30%] rounded-md flex justify-center items-center ${errors.securityCode ? "mt-[10px]" : "mt-[28px]"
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

          <div className="hidden xl:flex w-[60%] xl:w-[80%] xl:z940:w-[100%] items-center justify-start mb-1 mt-2">
            <p className="text-xs font-IRANYekanMedium ml-2">
              حساب کاربری دارید ؟
            </p>
            <div className="flex items-center">
              <Link
                to="/login"
                className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor"
              >
                وارد شوید

              </Link>
              <MinimalLeftIcon />
            </div>
          </div>

          <div className="w-[60%] xl:w-[80%] xl:z940:w-[100%] h-[40px] mt-4">
            <ButtonMain type="submit" disabled={loading}>
              {loading ? <ImSpinner8 className="animate-spin" size={16} /> : "ثبت نام"}
            </ButtonMain>
          </div>
        </div>
      </form>

      <div className="w-[40%] xl:hidden">
        <div className="flex items-center justify-end mb-2">
          <p className="text-xs font-IRANYekanMedium ml-2">
            حساب کاربری دارید ؟
          </p>
          <div className="flex items-center">
            <Link
              to="/login"
              className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor"
            >
              وارد شوید

            </Link>
            <MinimalLeftIcon />
          </div>
        </div>

        <LoginImg style={{ width: '100%' }} />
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

export default SignUpForm;
