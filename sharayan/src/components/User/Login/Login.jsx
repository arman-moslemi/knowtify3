import LoginImg from "../../../assets/icon/login/loginImg";
import { InputWithIcon } from "../../General";
import User from "../../../assets/icon/inputIcons/User";
import { useState } from "react";
const Login = () => {
  const [password, setPassword] = useState("");
    return(
      <div className="flex justify-between">
        <div>
          <span className="font-IRANYekanExtra text-xl text-secondColor">
            ورود به سامانه
          </span>
          <InputWithIcon
        icon={<User />}
        placeholder="رمز عبور"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        width="300px"
        marginTop="20px"
      />
        </div>
        <div>
          <LoginImg/>
        </div>
      </div>
    )
}

export default Login;