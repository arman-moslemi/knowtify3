import {useLocation, Link} from "react-router-dom";
import WhiteLogo from "../../../assets/img/knowtifyWhite.png";
import ButtonMain from "../../General/ButtonMain";
import {
    UpIcon,
    ProjectIcon,
    MentionsIcon,
    AnalysisIcon,
    CompareIcon,
    PdfIcon,
    ExcelIcon,
    ChatbotIcon,
    SettingIcon
} from "../../../assets/icon";
import Cookies from 'universal-cookie';
import { FaChevronLeft } from "react-icons/fa";
const Sidebar = ({sideBarOpen, props}) => {
    const location = useLocation(); // دریافت مسیر فعلی

    const isActive = (path) => location.pathname === path; // بررسی لینک فعال
    const cookies = new Cookies();
const navto=()=>{
return "http://portal.knowtify.ir/"+cookies.get('email')
}
    return (
        <div className="">
            <div className="flex items-center justify-between p-4">
                <img
                    src={WhiteLogo}
                    className={`${sideBarOpen
                    ? "w-[150px]"
                    : "w-[50px]"}`}
                    alt=""/>
                <div
                    className={`w-[85px] h-[35px] ${sideBarOpen
                    ? "block"
                    : "hidden"}`}>
                    <ButtonMain text="14">
                        <div className="flex items-center justify-center">
                            <UpIcon/>
                            <p className="text-[16px]">
                            ارتقا
                            </p>
                        </div>
                    </ButtonMain>
                </div>
            </div>
            <ul className="mt-20">
                <li>

                    <div
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        {isActive("/dashboard/projects") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <ProjectIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-4 ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            نام پروژه اینجا قرار بگیرد
                        </span>
                    </div>
                </li>
                <li>
                <Link
                        to="/dashboard/mentions"
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        {isActive("/dashboard/mentions") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <MentionsIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-4 ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            منشن‌ها
                        </span>
                    </Link>
                </li>
                <li>
                <Link
                        to="/dashboard/analysis"
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        {isActive("/dashboard/analysis") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <AnalysisIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-4 ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            آنالیزها
                        </span>
                    </Link>
                </li>
                <li>
                <Link
                        to="/dashboard/compare"
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        {isActive("/dashboard/compare") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <CompareIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-4 ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            مقایسه
                        </span>
                    </Link>
                </li>
                <li>
                <Link
                        to="/dashboard/projectSetting"
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        {isActive("/dashboard/projectSetting") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <SettingIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-4 ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            تنظیمات پروژه
                        </span>
                    </Link>
                </li>
                {/* <li>
                <Link
                        to={"http://chat.knowtify.ir/"+cookies.get('email')}
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        
                        <ChatbotIcon fill="#fff" width="21px" height="21px"/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-4 ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            چت بات
                        </span>
                    </Link>
                </li> */}
            </ul>
            <hr className="border-b border-b-borderGray mb-4"/>
            <span
                className={`text-white font-IRANYekanBold mt-4 mx-4 ${sideBarOpen
                ? "block"
                : "hidden"}`}>
                گزارش‌ها
            </span>
            <ul className="">
                <li>
                <Link
                        to="/dashboard/pdf"
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        {isActive("/dashboard/pdfReport") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <PdfIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-4 ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            گزارش با فرمت PDF
                        </span>
                    </Link>
                </li>
                <li>
                <Link
                        to="/dashboard/excel"
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        {isActive("/dashboard/excel") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <ExcelIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-4 ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            گزارش با فرمت Excel
                        </span>
                    </Link>
                </li>
            </ul>
            <hr className="border-b border-b-borderGray mb-4"/>
            <div className="flex justify-between items-center px-4">
            <Link to={'/dashboard/projects'} className="font-IRANYekanBold  text-mainColor">
            بازگشت به لیست پروژه ها
            </Link>
            <FaChevronLeft className="text-mainColor"/>
            </div>
        </div>
    );
};

export default Sidebar;
