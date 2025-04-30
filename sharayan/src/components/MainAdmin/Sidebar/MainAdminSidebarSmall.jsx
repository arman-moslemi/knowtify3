import {useLocation, Link} from "react-router-dom";
import { useState, useEffect } from "react";
import { FaCaretDown } from "react-icons/fa";
import { FaCaretUp } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import WhiteLogo from "../../../assets/img/whiteLogo.png";
import CloseWhite from "../../../assets/icon/User/CloseWhite";

const MainAdminSidebarSmall = ({setShowModal, props}) => {

    const [texts, setTexts] = useState(false);

    const location = useLocation(); // دریافت مسیر فعلی

    const isActive = (path) => location.pathname === path; // بررسی لینک فعال

    return (
        <>
          <div
            className="justify-start bg-darkGray bg-opacity-50 items-start flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none"
          >
        <div className=" bg-adminColor w-60 h-[600px]">
            <div className="flex items-center justify-between pt-6  px-6">
                <img
                    src={WhiteLogo}
                    className={"w-[65px]"}/>
                <button onClick={() => setShowModal(false)}>
                <CloseWhite/>
                </button>
                
            </div>
            <ul className="mt-10">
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
                        <FaUsers  fill="#fff" size={'25'}/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-[10px] block `}>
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
                        <FaUsers  fill="#fff" size={'25'}/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-[10px] block`}>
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
                        <FaUsers  fill="#fff" size={'25'}/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-[10px] block`}>
                            اشتراک‌ها
                        </span>
                    </Link>
                </li>
                <li>
                <div
                        className="relative  ">
                        
                        <button onClick={()=>setTexts(!texts)} className="flex justify-between items-center w-full pr-6 pt-4 pb-2 pl-3" >
                            <div className="flex">
                                <FaUsers  fill="#fff" size={'25'}/>
                                <p className={`text-white font-IRANYekanMedium mr-[10px] block`}>متن‌ها</p>
                            </div>
                            {texts === true ?
                            <FaCaretUp  fill="#fff"/>
                            :
                            <FaCaretDown fill="#fff"/>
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
                            className={`text-white font-IRANYekanMedium mr-[10px] block`}>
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
                            className={`text-white font-IRANYekanMedium mr-[10px] block`}>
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
            </ul>
            
        </div>
        </div>
        </>
    );
};

export default MainAdminSidebarSmall;