import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import User from "../../../assets/icon/inputIcons/User";
import { useState } from "react";
const Login = () => {
  const [email, setEmail] = useState("");
    return(
      <div className="flex justify-between">
        <div className="w-[50%]">
          <span className="font-IRANYekanExtra text-xl text-secondColor">
            ورود به سامانه
          </span>
          <InputWithIcon
          label="ایمیل"
        icon={<User />}
        placeholder="ایمیل خود را وارد کنید"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        width="300px"
        marginBlock="20px"
      />

<InputWithIcon
        icon={<User />}
        placeholder="ایمیل خود را وارد کنید"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        width="300px"
        marginBlock="20px"
      />
        </div>
        <div className="w-[50%]">
          <LoginImg/>
        </div>
      </div>
    )
}

export default Login;