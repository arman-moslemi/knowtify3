import { useState, useRef } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaRedo } from "react-icons/fa";
import { ImSpinner8 } from "react-icons/im";
import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import ButtonMain from "../../General/ButtonMain";
import MinimalLeftIcon from "../../../assets/icon/login/minimalLeft";
import MinimalRightIcon from "../../../assets/icon/login/minimalRight";
import Cookies from 'universal-cookie';
import { apiUrl, defaultLanguage } from "../../../commons/inFormTypes";
import axios from "axios";
import { axiosReq } from "../../../commons/axiosReq";
import { useTranslation } from "react-i18next";

const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);
const normalizeDigits = (s = "") =>
  s.replace(/[۰-۹]/g, d => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)]);
const guessNameFromEmail = (email = "") => {
  const local = email.split("@")[0];
  return local.split(/[._-]+/).filter(Boolean).map(s => s[0]?.toUpperCase() + s.slice(1)).join(" ");
};

const LoginUser = () => {
  const { t, i18n } = useTranslation("auth");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const captchaRef = useRef();
  const [generatedCode, setGeneratedCode] = useState(generateSecurityCode());
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [snipper, setSnipper] = useState(false);
  const [existData, setExistData] = useState(false);

  const navigate = useNavigate();
  const [errors, setErrors] = useState({ email: "", password: "", securityCode: "" });

  const ensureBearer = (tkn = "") => tkn?.startsWith("Bearer ") ? tkn : (tkn ? `Bearer ${tkn}` : "");
  const handleRefreshCode = () => setGeneratedCode(generateSecurityCode());

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (!value) setErrors(prev => ({ ...prev, email: t("errors.email_required") }));
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) setErrors(prev => ({ ...prev, email: t("errors.email_invalid") }));
    else setErrors(prev => ({ ...prev, email: "" }));
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (!value) setErrors(prev => ({ ...prev, password: t("errors.password_required") }));
    else if (value.length < 6) setErrors(prev => ({ ...prev, password: t("errors.password_min") }));
    else setErrors(prev => ({ ...prev, password: "" }));
  };

  const handleSecurityCodeChange = (e) => {
    const value = e.target.value;
    setSecurityCode(value);
    if (!value) setErrors(prev => ({ ...prev, securityCode: t("errors.captcha_required") }));
    else if (value !== generatedCode.toString()) setErrors(prev => ({ ...prev, securityCode: t("errors.captcha_invalid") }));
    else setErrors(prev => ({ ...prev, securityCode: "" }));
  };

  const validateForm = () => {
    const newErrors = { email: "", password: "", securityCode: "" };
    if (!email) newErrors.email = t("errors.email_required");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = t("errors.email_invalid");
    if (!password) newErrors.password = t("errors.password_required");
    else if (password.length < 6) newErrors.password = t("errors.password_min");
    if (!securityCode) newErrors.securityCode = t("errors.captcha_required");
    else if (securityCode !== generatedCode.toString()) newErrors.securityCode = t("errors.captcha_invalid");
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const fetchProfile = async (token) => {
    try {
      const res = await axios.get(apiUrl + "user", {
        headers: {
          // Authorization: ensureBearer(token),
          Authorization: token,
          'X-Frame-Options': 'Deny',
          'X-Content-Type-Options': "nosniff",
          'X-XSS-Protection': "1; mode=block",
          "Referrer-Policy": "same-origin",
          "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
          "language": defaultLanguage,
        }
      });
      const raw = res?.data || {};

      return {
        email: raw?.email || "",
        phoneNumber: raw?.["phone-number"] || raw?.phone_number || raw?.phoneNumber || "",
        fullName: raw?.["full-name"] || raw?.full_name || raw?.fullName || "",
        company: raw?.company || "",
      };
    } catch (e) {
      console.warn("profile fetch error:", e);
      return { email: "", phoneNumber: "", fullName: "", company: "" };
    }
  };

  const normalizeBooleans = (obj) => {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [
        k,
        v === "true" ? true : v === "false" ? false : v,
      ])
    );
  };

  const Submit2 = async () => {
    try {
      const response = await axiosReq(`account`, "get");
      console.log('xxxxx');
      console.log(response.data);
      if (response?.status === 200 || response?.status === 204) {
        const normalized = normalizeBooleans(response?.data || {});
        if (normalized.exist == true) {
          const cookies = new Cookies();
          const cookieOpts = rememberMe ? { path: "/", maxAge: 60 * 60 * 24 * 7 } : { path: "/" };
          cookies.set("type", normalized.type, cookieOpts);
          navigate("/dashboard/projects");
        }
        else {
          navigate("/registration");
        }
      }
    } catch (error) {
      console.error("Error fetching golden data:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true); setSnipper(true);
    try {
      const normalizedEmail = normalizeDigits(email);
      const normalizedPassword = normalizeDigits(password);
      const response = await axios.post(apiUrl + "sign-in", {
        email: normalizedEmail, password: normalizedPassword,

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
      if (response.status === 200) {
        const cookies = new Cookies();
        const cookieOpts = rememberMe ? { path: "/", maxAge: 60 * 60 * 24 * 7 } : { path: "/" };
        const token = response.headers.authorization;
        cookies.set("token", token, cookieOpts);
        cookies.set("email", normalizedEmail, cookieOpts);
        const profile = await fetchProfile(token);
        console.log('xzxzxxzz');
        console.log(profile);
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
        Submit2()
        // navigate("/dashboard/projects");
      } else setSnipper(false);
    } catch (error) {
      console.log(error);
      setErrors(prev => ({ ...prev, password: t("errors.invalid_credentials") }));
      setSnipper(false);
    } finally { setLoading(false); }
  };

  // متن‌ها و چیدمان وابسته به زبان
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";
  return (
    <div dir={dir} className="flex justify-between items-center">
      <form onSubmit={handleSubmit} className="w-[40%] ml-[10%] xl:w-[100%] xl:ml-0">
        <div className="w-full flex justify-between items-start">
          <h1 className="font-IRANYekanExtra text-xl text-secondColor mb-3">
            {t("title")}
          </h1>
          <div className="hidden xl:flex items-center mb-3 mt-1">
            <Link
              to="/"
              className={`text-xs font-IRANYekanBold ${isFA ? "ml-2" : "mr-2"} pb-1 text-mainColor border-b border-dashed border-mainColor`}
            >
              {t("back_to_site")}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
          </div>
        </div>

        <InputWithIcon
          label={t("email")}
          icon={<FaUser />}
          placeholder={t("email_placeholder")}
          type="email"
          value={email}
          onChange={handleEmailChange}
          width="100%"
          marginBlock="20px"
          iconColor="#ced6e3"
          errorIcon="#dc313d"
          error={errors.email}
          rtl={isFA}
        />

        <InputWithIcon
          label={t("password")}
          icon={<FaLock />}
          placeholder={t("password_placeholder")}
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

        <div className="flex items-center w-[100%] justify-between">
          <InputWithIcon
            label={t("security_code")}
            icon={<FaLock />}
            placeholder={t("security_code_placeholder")}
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

          <div className={`text-sm font-extrabold text-gray-500 bg-verifyBg h-[40px] w-[30%] rounded-md flex justify-center items-center ${errors.securityCode ? "mt-[10px]" : "mt-[28px]"} ${isFA ? "mr-4" : "ml-4"}`}>
            {generatedCode}
          </div>

          <button
            type="button"
            onClick={handleRefreshCode}
            className={`px-4 py-2 bg-blue-500 text-black rounded-md ${isFA ? "ml-2" : "mr-2"} ${errors.securityCode ? "mt-[10px]" : "mt-[28px]"}`}
            aria-label="refresh security code"
            title="refresh"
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
          <label htmlFor="rememberMe" className={`${isFA ? "mr-2" : "ml-2"} text-[12px] font-medium font-IRANYekanNormal text-gray-700`}>
            {t("remember_me")}
          </label>
        </div>

        <div className="w-[100%] h-[40px] mt-4">
          <ButtonMain type="submit" disabled={loading}>
            {loading ? <ImSpinner8 className="animate-spin" size={16} /> : t("login")}
          </ButtonMain>
        </div>

        <div className="flex items-center justify-start mt-2">
          <p className={`text-xs font-IRANYekanMedium ${isFA ? "ml-2" : "mr-2"}`}>
            {t("forgot_q")}
          </p>
          <div className="flex items-center">
            <Link to="/forgetPassword" className={`text-xs font-IRANYekanBold ${isFA ? "ml-2" : "mr-2"} pb-1 text-mainColor border-b border-dashed border-mainColor`}>
              {t("forgot")}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
          </div>
        </div>

        <div className="hidden xl:flex items-center justify-start mt-2">
          <p className={`text-xs font-IRANYekanMedium ${isFA ? "ml-2" : "mr-2"}`}>
            {t("no_account_q")}
          </p>
          <div className="flex items-center">
            <Link to="/signup" className={`text-xs font-IRANYekanBold ${isFA ? "ml-2" : "mr-2"} pb-1 text-mainColor border-b border-dashed border-mainColor`}>
              {t("signup")}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
          </div>
        </div>
      </form>

      <div className="w-[50%] xl:hidden">
        <div className="flex items-center justify-end mb-2">
          <p className={`text-xs font-IRANYekanMedium ${isFA ? "ml-2" : "mr-2"}`}>
            {t("no_account_q")}
          </p>
          <div className="flex items-center">
            <Link to="/signup" className={`text-xs font-IRANYekanBold ${isFA ? "ml-2" : "mr-2"} pb-1 text-mainColor border-b border-dashed border-mainColor`}>
              {t("signup")}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
          </div>
        </div>

        <LoginImg />
        <div className="flex items-center justify-end mt-2">
          <div className="flex items-center">
            <Link to="/" className={`text-xs font-IRANYekanBold ${isFA ? "ml-2" : "mr-2"} pb-1 text-mainColor border-b border-dashed border-mainColor`}>
              {t("back_to_site")}
            </Link>
            {isFA ? <MinimalLeftIcon /> : <MinimalRightIcon />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginUser;
