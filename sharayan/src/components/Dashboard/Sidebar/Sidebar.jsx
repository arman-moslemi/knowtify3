import WhiteLogo from "../../../assets/img/whiteLogo.png"
import ButtonMain from "../../General/ButtonMain";
import { UpIcon, ProjectIcon,MentionsIcon,AnalysisIcon,CompareIcon,PdfIcon,ExcelIcon} from "../../../assets/icon";
import { Link } from "react-router-dom";
const Sidebar = ({sideBarOpen,props}) =>{

    return(
        <div className="p-4">
        <div className="flex items-center justify-between">
            <img src={WhiteLogo} className={`${sideBarOpen? "w-[65px]" : "w-[50px]"}`}/>
            <div className={`w-[85px] h-[40px] ${sideBarOpen ? "block" : "hidden"}`}>
                <ButtonMain text="14" >
                   <div className="flex items-center justify-center">
                   <UpIcon/> ارتقا
                   </div>
                </ButtonMain>
            </div>
        </div>
        <ul className="mt-10">
            <li>
                <Link to="" className="flex items-center">
                    <ProjectIcon fill="#fff" width="20px" height="20px"/>
                    <span className="text-white font-IRANYekanMedium mr-4">
                        پروژه‌ها
                    </span>
                </Link>
            </li>
        </ul>
        </div>
    )
}

export default Sidebar;