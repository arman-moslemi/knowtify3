import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaCaretDown } from "react-icons/fa";
import { FaCaretUp } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import WhiteLogo from "../../../assets/img/whiteLogo.png";


const MainAdminSidebar = ({ sideBarOpen, props }) => {

    const [texts, setTexts] = useState(false);
    const [blog, setBlog] = useState(false);

    const location = useLocation(); // دریافت مسیر فعلی

    const isActive = (path) => location.pathname === path; // بررسی لینک فعال

    return (
        <div className="">
            <div className="flex items-center justify-start py-4 px-6">
                <img
                    src={WhiteLogo}
                    className={`${sideBarOpen
                        ? "w-[65px]"
                        : "w-[50px]"}`} />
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
                        <FaUsers fill="#fff" size={'25'} />
                        <span
                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                ? "block"
                                : "hidden"} `}>
                            کاربران سامانه
                        </span>
                    </Link>
                </li>
                <li>
                    <Link
                        to="/mainAdmin/systemAdmins"
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        {isActive("/mainAdmin/systemAdmins") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                    content: "''"
                                }}></span>
                        )}
                        <FaUsers fill="#fff" size={'25'} />
                        <span
                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                ? "block"
                                : "hidden"} `}>
                            ادمین‌ها
                        </span>
                    </Link>
                </li>
                <li>
                    <Link
                        to="/mainAdmin/subscriptions"
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        {isActive("/mainAdmin/subscriptions") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                    content: "''"
                                }}></span>
                        )}
                        <FaUsers fill="#fff" size={'25'} />
                        <span
                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                ? "block"
                                : "hidden"} `}>
                            اشتراک‌ها
                        </span>
                    </Link>
                </li>
                <li>
                    <div
                        className="relative  ">

                        <button onClick={() => setTexts(!texts)} className="flex justify-between items-center w-full pr-6 pt-4 pb-2 pl-3" >
                            <div className="flex">
                                <FaUsers fill="#fff" size={'25'} />
                                <p className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                    ? "block"
                                    : "hidden"} `}>متن‌ها</p>
                            </div>
                            {texts === true ?
                                <FaCaretUp fill="#fff" />
                                :
                                <FaCaretDown fill="#fff" />
                            }
                        </button>
                        {texts === true ?
                            <ul>
                                <li>
                                    <Link
                                        to="/mainAdmin/aboutUs"
                                        className="relative flex items-center  pr-12 pt-4 pb-2">
                                        {isActive("/mainAdmin/aboutUs") && (
                                            <span
                                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                                style={{
                                                    content: "''"
                                                }}></span>
                                        )}
                                        <span
                                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                                ? "block"
                                                : "hidden"} `}>
                                            درباره ما
                                        </span>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/mainAdmin/contactUs"
                                        className="relative flex items-center  pr-12 py-2">
                                        {isActive("/mainAdmin/contactUs") && (
                                            <span
                                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                                style={{
                                                    content: "''"
                                                }}></span>
                                        )}
                                        <span
                                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                                ? "block"
                                                : "hidden"} `}>
                                            تماس با ما
                                        </span>
                                    </Link>
                                </li>
                                {/* <li>
                            <Link
                            to="/mainAdmin/systemUsers"
                            className="relative flex items-center  pr-12 py-2">
                            {isActive("/mainAdmin/systemUsers") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                            )}
                            <span
                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                ? "block"
                                : "hidden"} `}>
                            محتوای بخش اول 
                            </span>
                            </Link>
                            </li>
                            <li>
                            <Link
                            to="/mainAdmin/systemUsers"
                            className="relative flex items-center  pr-12 py-2">
                            {isActive("/mainAdmin/systemUsers") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                content: "''"
                            }}></span>
                            )}
                            <span
                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                ? "block"
                                : "hidden"} `}>
                            خدمات 
                            </span>
                            </Link>
                            </li> */}
                            </ul>
                            :
                            null
                        }
                    </div>
                </li>

                <li>
                    <div
                        className="relative  ">

                        <button onClick={() => setBlog(!blog)} className="flex justify-between items-center w-full pr-6 pt-4 pb-2 pl-3" >
                            <div className="flex">
                                <FaUsers fill="#fff" size={'25'} />
                                <p className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                    ? "block"
                                    : "hidden"} `}>بلاگ</p>
                            </div>
                            {blog === true ?
                                <FaCaretUp fill="#fff" />
                                :
                                <FaCaretDown fill="#fff" />
                            }
                        </button>
                        {blog === true ?
                            <ul>
                                {/* <li>
                                    <Link
                                        to={"/mainAdmin/newsPendingConfirmation"}
                                        className="relative flex items-center  pr-12 py-2">
                                        {isActive("/mainAdmin/newsPendingConfirmation") && (
                                            <span
                                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                                style={{
                                                    content: "''"
                                                }}></span>
                                        )}
                                        <span
                                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                                ? "block"
                                                : "hidden"} `}>
                                            اخبار در انتظار تایید
                                        </span>
                                    </Link>
                                </li> */}
                                <li>
                                    <Link
                                        to={"/mainAdmin/PublishedNewses"}
                                        className="relative flex items-center  pr-12 py-2">
                                        {isActive("/mainAdmin/PublishedNewses") && (
                                            <span
                                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                                style={{
                                                    content: "''"
                                                }}></span>
                                        )}
                                        <span
                                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                                ? "block"
                                                : "hidden"} `}>
                                            اخبار منتشر شده                                        </span>
                                    </Link>
                                </li>
                                {/* <li>
                                    <Link
                                        to={"/mainAdmin/rejectedNewses"}
                                        className="relative flex items-center  pr-12 py-2">
                                        {isActive("/mainAdmin/rejectedNewses") && (
                                            <span
                                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                                style={{
                                                    content: "''"
                                                }}></span>
                                        )}
                                        <span
                                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                                ? "block"
                                                : "hidden"} `}>
                                            اخبار رد شده                                       </span>
                                    </Link>
                                </li> */}
                                <li>
                                    <Link
                                        to={"/mainAdmin/ScheduledNews"}
                                        className="relative flex items-center  pr-12 py-2">
                                        {isActive("/mainAdmin/ScheduledNews") && (
                                            <span
                                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                                style={{
                                                    content: "''"
                                                }}></span>
                                        )}
                                        <span
                                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                                ? "block"
                                                : "hidden"} `}>
                                            اخبار در صف انتشار                                      </span>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to={"/mainAdmin/uploadNews/release"}
                                        className="relative flex items-center  pr-12 py-2">
                                        {isActive("/mainAdmin/uploadNews/release") && (
                                            <span
                                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                                style={{
                                                    content: "''"
                                                }}></span>
                                        )}
                                        <span
                                            className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                                ? "block"
                                                : "hidden"} `}>
                                            بارگزاری خبر جدید                                   </span>
                                    </Link>
                                </li>

                            </ul>
                            :
                            null
                        }
                    </div>
                </li>
            </ul>

        </div>
    );
};

export default MainAdminSidebar;
