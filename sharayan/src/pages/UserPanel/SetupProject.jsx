import Logo from "../../assets/img/knowtifyLogo.png";
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Setup } from "../../components";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
const SetupProject = () => {
  const { t, i18n } = useTranslation("setUpProject");
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";
    return(
        <div dir={dir} className="w-full h-screen bg-[#f1f1f3]">
           <div className="bg-white h-[80px] c550:h-36 w-full p-[50px] c550:p-3 flex c550:flex-col items-center c550:items-start u390:items-center justify-between">
                <img src={Logo} className="w-[150px]" alt=""/>
                <div className="flex c550:w-[100%] items-center u390:justify-center justify-end mt-2">
          <div className="flex items-center">
            <Link
              to="/dashboard/projects"
              className={`text-base font-IRANYekanExtra ${isFA? "ml-2" : "mr-2"} pb-1 text-[#2E3F59] `}
            >
             {t('return')}
            </Link>
           {isFA ?<FaChevronLeft color="#ffb921" size="20px"/> : <FaChevronRight color="#ffb921" size="20px"/> }
          </div>
        </div>
           </div>
           <Setup/>
        </div>
    )
}

export default SetupProject;
//yasaman