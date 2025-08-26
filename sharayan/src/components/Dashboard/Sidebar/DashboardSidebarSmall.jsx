import {useLocation, Link} from "react-router-dom";
import WhiteLogo from "../../../assets/img/knowtifyWhite.png";
import CloseWhite from "../../../assets/icon/User/CloseWhite";
import ButtonMain from "../../General/ButtonMain";
import {
    UpIcon,
    ProjectIcon,
    MentionsIcon,
    AnalysisIcon,
    CompareIcon,
    PdfIcon,
    ExcelIcon,
    SettingIcon
} from "../../../assets/icon";
import Cookies from 'universal-cookie';

const DashboardSidebarSmall = ({setShowModal, props}) => {
    const location = useLocation(); // دریافت مسیر فعلی

    const isActive = (path) => location.pathname === path; // بررسی لینک فعال
    const cookies = new Cookies();

    return (
        <>
          <div
            className="justify-start items-start bg-darkGray bg-opacity-65 flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none"
          >
        <div className="bg-secondColor w-[290px] h-[650px] ">
            <div className="flex items-center justify-between p-4">
                <img
                    src={WhiteLogo}
                    className={
                    "w-[150px]"
                }/>
                <div
                    className={`w-[85px] h-[65px] flex flex-col items-end justify-between`}>
                    <button onClick={()=>setShowModal(false)}><CloseWhite/></button>
                    
                    <div className="h-[30px] w-[75px]">
                    <ButtonMain text="14">
                        <div className="flex  items-center justify-center">
                            <UpIcon/>
                            <p className="text-[16px]">
                            ارتقا
                            </p>
                        </div>
                    </ButtonMain>
                    </div>
                </div>
            </div>
            <ul className="mt-20">
                <li>

                    <Link
                        to="/dashboard/projects"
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
                            className={`text-white font-IRANYekanMedium mr-4
                            block
                            `}>
                            پروژه‌ها
                        </span>
                    </Link>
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
                            className={`text-white font-IRANYekanMedium mr-4
                            block
                            `}>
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
                            className={`text-white font-IRANYekanMedium mr-4 
                            block
                            `}>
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
                            className={`text-white font-IRANYekanMedium mr-4
                            block
                            `}>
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
                            className={`text-white font-IRANYekanMedium mr-4 block
                            `}>
                            تنظیمات پروژه
                        </span>
                    </Link>
                </li>
                  <li>
                {/* <Link
                        to={"http://chat.knowtify.ir/"+cookies.get('email')}
                        className="relative flex items-center my-[10px] pr-6 py-4">
                      
                        <CompareIcon fill="#fff" width="25px" height="25px"/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-4
                            block
                            `}>
                             چت بات
                        </span>
                    </Link> */}
                </li>
            </ul>
            <hr className="border-b border-b-borderGray mb-4"/>
            <span
                className={`text-white font-IRANYekanBold mt-4 mx-4
                block
                `}>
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
                            className={`text-white font-IRANYekanMedium mr-4 
                            block
                            `}>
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
                            className={`text-white font-IRANYekanMedium mr-4
                            block
                            `}>
                            گزارش با فرمت Excel
                        </span>
                    </Link>
                </li>
            </ul>
        </div>
        </div>
        </>
    );
};

export default DashboardSidebarSmall;