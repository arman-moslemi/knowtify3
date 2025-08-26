import Logo from "../../assets/img/knowtifyLogo.png";
import { FaChevronLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Setup } from "../../components";
import { useNavigate } from "react-router-dom";
const SetupProject = () => {
    
    return(
        <div className="w-full h-screen bg-[#f1f1f3]">
           <div className="bg-white h-[80px] c550:h-36 w-full p-[50px] c550:p-3 flex c550:flex-col items-center c550:items-start u390:items-center justify-between">
                <img src={Logo} className="w-[150px]" alt=""/>
                <div className="flex c550:w-[100%] items-center u390:justify-center justify-end mt-2">
          <div className="flex items-center">
            <Link
              to="/dashboard/projects"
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