import { useState } from "react";
import { FaUser, FaLock, FaRedo } from "react-icons/fa";
import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import ButtonMain from "../../General/ButtonMain";
import { Link } from "react-router-dom";
// تابع تولید کد امنیتی (6 رقمی)
const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const Login = () => {
  // استیت‌ها
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState(generateSecurityCode());
  const [rememberMe, setRememberMe] = useState(false); // استیت چک‌باکس

  // مدیریت تغییر کد امنیتی
  const handleRefreshCode = () => setGeneratedCode(generateSecurityCode());
  const handleSecurityCodeChange = (e) => setSecurityCode(e.target.value);
  const handleRememberMeChange = (e) => setRememberMe(e.target.checked);

  return (
    <div className="flex justify-between">
      {/* فرم ورود */}
      <div className="w-[50%]">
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
          onChange={(e) => setEmail(e.target.value)}
          width="300px"
          marginBlock="20px"
          iconColor="#ced6e3"
        />

        {/* فیلد رمز عبور */}
        <InputWithIcon
          label="رمز عبور"
          icon={<FaLock />}
          placeholder="رمز عبور خود را وارد کنید"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          width="300px"
          marginBlock="20px"
          iconColor="#ced6e3"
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
          />

          {/* نمایش کد تولید شده */}
          <div className="text-sm font-extrabold text-gray-500 mt-[28px] mr-4 bg-verifyBg h-[40px] w-[80px] rounded-md flex justify-center items-center">
            {generatedCode}
          </div>

          {/* دکمه رفرش کد */}
          <button
            onClick={handleRefreshCode}
            className="px-4 py-2 bg-blue-500 text-black rounded-md ml-2 mt-[28px]"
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
            onChange={handleRememberMeChange}
            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label
            htmlFor="rememberMe"
            className="mr-1 text-[12px] font-medium font-IRANYekanNormal text-gray-700"
          >
            مرا به خاطر بسپار
          </label>
        </div>
        <div className="w-[300px] h-[40px] mt-2"><ButtonMain>ورود</ButtonMain></div> </div>

      {/* تصویر سمت چپ */}
      <div className="w-[50%]">
        <LoginImg />
      </div>
    </div>
  );
};

export default Login;
