import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaRedo } from "react-icons/fa";
import { ImSpinner8 } from "react-icons/im"; // آیکون اسپینر
import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import ButtonMain from "../../General/ButtonMain";
import MinimalLeftIcon from "../../../assets/icon/login/minimalLeft";
import Cookies from 'universal-cookie';
import { apiUrlAsp } from "../../../commons/inFormTypes";
import axios from "axios";

const generateSecurityCode = () => Math.floor(100000 + Math.random() * 900000);

const LoginAdmin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState(generateSecurityCode());
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false); //
  const [snipper, setSnipper] = useState(false);

  let navigate = useNavigate();
  const [errors, setErrors] = useState({
    username: "",
    password: "",
    securityCode: "",
  });

  const handleRefreshCode = () => setGeneratedCode(generateSecurityCode());

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);

    if (!value) {
      setErrors((prevErrors) => ({ ...prevErrors, username: "نام کاربری نباید خالی باشد !" }));
    // } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    //   setErrors((prevErrors) => ({ ...prevErrors, username: "فرمت ایمیل معتبر نیست !" }));
     } else {
      setErrors((prevErrors) => ({ ...prevErrors, username: "" }));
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
      username: "",
      password: "",
      securityCode: "",
    };

    if (!username) {
      newErrors.username = "!نام کاربری نباید خالی باشد.";
    // } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username)) {
    //   newErrors.email = "ایمیل نا معتبر";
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

  const handleSubmit =async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
    await  setTimeout(() => {
        console.log("فرم با موفقیت ارسال شد:", { username, password, securityCode });
        axios.post(apiUrlAsp + "api/Auth/Login", {
                        username: username.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)),
                        password: password.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
                    })
                    .then(function (response) {
                        console.log(123456)
                        console.log(response)

                        if (response.request.status == 200) {
                            const cookies = new Cookies();
                            cookies.set('token', response.data.token, { path: '/' })
                            cookies.set('name', response.data.fullName, {path: '/'})

                            setSnipper(false)
                            navigate("/mainAdmin/systemUsers");
                            
                        }
                        else {
                            setSnipper(false)
                        }
                    })
                    .catch(function (error) {
                        console.log(error);
                        setSnipper(false)

                    });
        setLoading(false);
      }, 2000);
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
          label="نام کاربری"
          icon={<FaUser />}
          placeholder="نام کاربری خود را وارد کنید"
          type="username"
          value={username}
          onChange={handleUsernameChange}
          width="100%"
          marginBlock="20px"
          iconColor="#ced6e3"
          errorIcon="#dc313d"
          error={errors.username}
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

      <div className="w-[50%] flex justify-center xl:hidden">
        
        
        <LoginImg />
        
      </div>

    </div>
  );
};

export default LoginAdmin;