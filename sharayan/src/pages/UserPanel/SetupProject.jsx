import Logo from "../../assets/icon/User/Logo";
import { FaChevronLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Setup } from "../../components";
const SetupProject = () => {
    return(
        <div className="w-full h-screen bg-[#f1f1f3]">
           <div className="bg-white h-[80px] w-full p-[50px] flex items-center justify-between">
                <Logo color={'#2E3F59'} width="80px"/>
                <div className="flex items-center justify-end mt-2">
          <div className="flex items-center">
            <Link
              to="/"
              className="text-base font-IRANYekanExtra ml-2 pb-1 text-[#2E3F59] "
            >
              بازگشت به داشبورد
            </Link>
           <FaChevronLeft color="#ffb921" size="20px"/>
          </div>
        </div>
           </div>
           <Setup/>
        </div>
    )
}

export default SetupProject;
//yasaman