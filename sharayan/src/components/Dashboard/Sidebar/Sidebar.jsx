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
import { FaChevronRight } from "react-icons/fa";
import { useEffect, useState } from "react";
import { axiosReq } from "../../../commons/axiosReq";
import { useTranslation } from "react-i18next";
const Sidebar = ({sideBarOpen, props}) => {
    const { t, i18n } = useTranslation("sideBar");
  const isFA = (i18n.language || "fa").startsWith("fa");
const dir = isFA ? "rtl" : "ltr";
    const location = useLocation(); // دریافت مسیر فعلی

    const isActive = (path) => location.pathname === path; // بررسی لینک فعال
    const [projectName, setProjectName] = useState("");

     useEffect(() => {
       // 1) از state صفحه اگر موجود است
       const st = location.state?.project;
       if (st?.name) {
         setProjectName(st.name);
         try { localStorage.setItem("selectedProject", JSON.stringify(st)); } catch {}
         return;
       }
       // 2) از localStorage بخوان
       try {
         const saved = JSON.parse(localStorage.getItem("selectedProject") || "null");
         if (saved?.name) { setProjectName(saved.name); return; }
         // 3) اگر فقط id داشتیم، از API بگیر
         if (saved?.id) {
           axiosReq(`alert/${saved.id}`, "get")
             .then(res => {
               const name = res?.data?.name || res?.data?.title;
              if (name) {
                 setProjectName(name);
                 try { localStorage.setItem("selectedProject", JSON.stringify({ id: saved.id, name })); } catch {}
              }
            })
            .catch(() => {});
        }
       } catch {}
     }, [location.key]); // با هر ناوبری دوباره چک می‌کند
    const cookies = new Cookies();
const navto=()=>{
return "http://portal.knowtify.ir/"+cookies.get('email')
}
    return (
        <div className="h-auto">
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
                            {t('buttons.upgrade')}
                            </p>
                        </div>
                    </ButtonMain>
                </div>
            </div>
            <ul className="mt-3">
                <li>

                    <div
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6" } py-4`}>
                        {isActive("/dashboard/projects") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <ProjectIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium   ${isFA ? "mr-4" : "ml-4" } ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                           {projectName || t('project.name_placeholder')}
                        </span>
                    </div>
                </li>
                <li>
                <Link
                        to="/dashboard/mentions"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6" } py-4`}>
                        {isActive("/dashboard/mentions") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <MentionsIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4" }  ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            {t('menu.mentions')}
                        </span>
                    </Link>
                </li>
                <li>
                <Link
                        to="/dashboard/analysis"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6" } py-4`}>
                        {isActive("/dashboard/analysis") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <AnalysisIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4" }  ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                             {t('menu.analysis')}
                        </span>
                    </Link>
                </li>
                <li>
                <Link
                        to="/dashboard/compare"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6" } py-4`}>
                        {isActive("/dashboard/compare") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <CompareIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4" }  ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                         {t('menu.compare')}
                        </span>
                    </Link>
                </li>
                <li>
                <Link
                        to="/dashboard/projectSetting"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6" } py-4`}>
                        {isActive("/dashboard/projectSetting") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <SettingIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4" }  ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            {t('menu.project_setting')}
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
               {t('sections.reports')}
            </span>
            <ul className="">
                <li>
                <Link
                        to="/dashboard/pdf"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6" } py-4`}>
                        {isActive("/dashboard/pdfReport") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <PdfIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4" }  ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            {t('menu.pdf_report')}
                        </span>
                    </Link>
                </li>
                <li>
                <Link
                        to="/dashboard/excel"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6" } py-4`}>
                        {isActive("/dashboard/excel") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <ExcelIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4" }  ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                             {t('menu.excel_report')}
                        </span>
                    </Link>
                </li>
            </ul>
            <hr className="border-b border-b-borderGray mb-4"/>
            <div className="flex justify-between items-center w-full">
            <Link
                       to={'/dashboard/projects'}
                       className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6" } py-4`}>
                                               <ProjectIcon fill="#f7ba34" width="25px" height="25px"/>

                        <span
                            className={`font-IRANYekanBold  text-mainColor ${isFA ? "mr-4" : "ml-4" }  ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            {t('menu.back_to_projects')}
                        </span>
                       {isFA ? <FaChevronLeft className="text-mainColor"/> : <FaChevronRight className="text-mainColor"/> } 
                    </Link>
           
           
            </div>
        </div>
    );
};

export default Sidebar;
