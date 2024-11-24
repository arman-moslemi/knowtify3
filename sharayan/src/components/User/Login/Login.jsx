import LoginImg from "../../../assets/icon/login/loginImg";
import {InputWithIcon} from "../../General";

import {useState} from "react";
import {FaUser, FaLock} from "react-icons/fa";
const Login = () => {
    const [email,
        setEmail] = useState("");
    const [password,
        setPassword] = useState("");
    return (
        <div className="flex justify-between">
            <div className="w-[50%]">
                <span className="font-IRANYekanExtra text-xl text-secondColor">
                    ورود به سامانه
                </span>
                <InputWithIcon
                    label="ایمیل"
                    icon={< FaUser />}
                    placeholder="ایمیل خود را وارد کنید"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    width="300px"
                    marginBlock="20px"
                    iconColor="#ced6e3"/>

                <InputWithIcon
                    label="رمز عبور"
                    icon={< FaLock />}
                    placeholder="رمز عبور خود را وارد کنید"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    width="300px"
                    marginBlock="20px"
                    iconColor="#ced6e3"/>
            </div>
            <div className="w-[50%]">
                <LoginImg/>
            </div>
        </div>
    )
}

export default Login;