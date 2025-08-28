import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaRedo } from "react-icons/fa";
import { ImSpinner8 } from "react-icons/im"; // آیکون اسپینر
import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import ButtonMain from "../../General/ButtonMain";
import MinimalLeftIcon from "../../../assets/icon/login/minimalLeft";
import Cookies from 'universal-cookie';
import { apiUrl } from "../../../commons/inFormTypes";
import axios from "axios";

const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);
const normalizeDigits = (s = "") =>
  s.replace(/[۰-۹]/g, d => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)]);
const guessNameFromEmail = (email="") => {
  const local = email.split("@")[0];
  return local.split(/[._-]+/).filter(Boolean).map(s => s[0]?.toUpperCase()+s.slice(1)).join(" ");
};
const LoginUser = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const captchaRef = useRef();
  const [generatedCode, setGeneratedCode] = useState(generateSecurityCode());
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false); //
  const [snipper, setSnipper] = useState(false);

  let navigate = useNavigate();
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    securityCode: "",
  });
  const ensureBearer = (t="") => t?.startsWith("Bearer ") ? t : (t ? `Bearer ${t}` : "");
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

    return !Object.values(newErrors).some((error) => error);
  };
  const fetchProfile = async (token) => {
    try {
      const res = await axios.get(apiUrl + "user", {
        headers: { Authorization: ensureBearer(token) },
      });
      const raw = res?.data || {};
      // نرمال‌سازی کلیدها
      return {
        email: raw?.email || "",
        phoneNumber: raw?.["phone-number"] || raw?.phone_number || raw?.phoneNumber || "",
        fullName: raw?.["full-name"] || raw?.full_name || raw?.fullName || "",
        company: raw?.company || "",
      };
    } catch (e) {
      console.warn("خطا در دریافت پروفایل:", e);
      return { email: "", phoneNumber: "", fullName: "", company: "" };
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setSnipper(true);

    try {
      const normalizedEmail = normalizeDigits(email);
      const normalizedPassword = normalizeDigits(password);

      // 1) لاگین
      const response = await axios.post(apiUrl + "sign-in", {
        email: normalizedEmail,
        password: normalizedPassword,
      });

      if (response.status === 200) {
        const cookies = new Cookies();

        // اگر «مرا به خاطر بسپار» روشن باشد، کوکی‌ها ماندگارتر شوند
        const cookieOpts = rememberMe
          ? { path: "/", maxAge: 60 * 60 * 24 * 7 } // 7 روز
          : { path: "/" };

        const token = response.headers.authorization; // مثلا "Bearer xxxxxx"
        cookies.set("token", token, cookieOpts);
        cookies.set("email", normalizedEmail, cookieOpts);

        // 2) پروفایل بگیر (full_name, company, ...)
        const profile = await fetchProfile(token);

        const displayName = profile.fullName || guessNameFromEmail(normalizedEmail);
        const userForCookie = {
          email: profile.email || normalizedEmail,
          phoneNumber: profile.phoneNumber || "",
          fullName: displayName || "",
          company: profile.company || "",
        };
        cookies.set("user", JSON.stringify(userForCookie), cookieOpts);
        if (displayName) cookies.set("displayName", displayName, cookieOpts);
        if (profile.company) cookies.set("company", profile.company, cookieOpts);
        if (profile.phoneNumber) cookies.set("phoneNumber", profile.phoneNumber, cookieOpts);
        setSnipper(false);
        navigate("/setUpProject");
      } else {
        setSnipper(false);
      }
    } catch (error) {
      console.log(error);
      setSnipper(false);
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------------------


  return (
    <div className="flex justify-between items-center">
      <form onSubmit={handleSubmit} className="w-[40%] ml-[10%] xl:w-[100%] xl:ml-0">
        <div className="w-full flex justify-between items-start">
        <h1 className="font-IRANYekanExtra text-xl text-secondColor mb-3">
          ورود به سامانه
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

        <InputWithIcon
          label="ایمیل"
          icon={<FaUser />}
          placeholder="ایمیل خود را وارد کنید"
          type="email"
          value={email}
          onChange={handleEmailChange}
          width="100%"
          marginBlock="20px"
          iconColor="#ced6e3"
          errorIcon="#dc313d"
          error={errors.email}
        />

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

        <div className="flex items-center w-[100%] justify-between">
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

        <div className="w-[100%] h-[40px] mt-4">
          <ButtonMain type="submit" disabled={loading}>
            {loading ? <ImSpinner8 className="animate-spin" size={16} /> : "ورود"}
          </ButtonMain>
        </div>
        <div className="flex items-center justify-start mt-2">
            <p className="text-xs font-IRANYekanMedium ml-2">
             رمز عبور خود را فراموش کرده اید ؟
            </p>
          <div className="flex items-center">
          <Link to="/forgetPassword" className="text-xs font-IRANYekanBold ml-2 pb-1 text-mainColor border-b border-dashed border-mainColor">
              فراموشی رمز عبور
            </Link>
           <MinimalLeftIcon/>
          </div>
          </div>
          <div className="hidden xl:flex items-center justify-start mt-2">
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

export default LoginUser;
