import {useLocation, Link} from "react-router-dom";
import WhiteLogo from "../../../assets/img/whiteLogo.png";
import ButtonMain from "../../General/ButtonMain";
import {
    UpIcon,
    ProjectIcon,
    MentionsIcon,
    AnalysisIcon,
    CompareIcon,
    PdfIcon,
    ExcelIcon
} from "../../../assets/icon";

const MainAdminSidebar = ({sideBarOpen, props}) => {
    const location = useLocation(); // دریافت مسیر فعلی

    const isActive = (path) => location.pathname === path; // بررسی لینک فعال

    return (
        <div className="">
            <div className="flex items-center justify-start py-4 px-6">
                <img
                    src={WhiteLogo}
                    className={`${sideBarOpen
                    ? "w-[65px]"
                    : "w-[50px]"}`}/>
            </div>
            <ul className="mt-20">
                <li>

                    <Link
                        to="/mainAdmin/systemUsers"
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        {isActive("/mainAdmin/systemUsers") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                        )}
                        <span
                            className={`text-white font-IRANYekanMedium `}>
                            کاربران سامانه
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
                        <span
                            className={`text-white font-IRANYekanMedium }`}>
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
                        {isActive("/dashboard/pdf") && (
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
        </div>
    );
};

export default MainAdminSidebar;
