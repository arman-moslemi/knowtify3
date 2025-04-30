import { useState, useEffect } from "react";
import { Menu, ClockIcon, SettingIcon, Calendar, ExitIcon } from "../../../assets/icon/index";
import { InputWithIcon } from "../../General";
import { FaSearch, FaCaretDown } from "react-icons/fa";
import StarImg from "../../../assets/img/StarImg.png";
import { Link } from "react-router-dom";
import MainAdminSidebarSmall from "../Sidebar/MainAdminSidebarSmall";

const MainAdminNavbar = ({ onMenuClick }) => {
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [openMenu, setOpenMenu] = useState(false);
  const [showDetailBox, setShowDetailBox] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State برای کنترل باز یا بسته بودن منو

  useEffect(() => {
    // تابع برای گرفتن زمان و تاریخ
    const updateTime = () => {
      const now = new Date();
      const options = { timeZone: "Asia/Tehran", hour12: false };
      const timeFormatter = new Intl.DateTimeFormat("fa-IR", {
        ...options,
        hour: "2-digit",
        minute: "2-digit",
      });
      const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
        ...options,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });

      setCurrentTime(timeFormatter.format(now));
      setCurrentDate(dateFormatter.format(now));
    };

    // اجرای تابع و به‌روزرسانی هر ثانیه
    updateTime();
    const intervalId = setInterval(updateTime, 1000);

    // پاک کردن تایمر هنگام خروج از کامپوننت
    return () => clearInterval(intervalId);
  }, []);

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen); // وضعیت منو را تغییر می‌دهیم
    onMenuClick(); // اگر تابع onMenuClick هم باید اجرا شود
  };

  const handleMenuClickSmall = () => {
    setOpenMenu(!openMenu);  
  };

  return (
    <>
      <div
        className="bg-white xl:hidden h-[70px] w-full py-[20px] pl-[50px] flex items-center justify-between"
        style={{ paddingRight: isMenuOpen ? "120px" : "260px" }} // اعمال padding-right داینامیک
      >
        <div className="flex items-center">
          <div className="ml-4 hover:cursor-pointer" onClick={handleMenuClick}>
            <Menu width="28px" height="20px" fill="#929292" />
          </div>
          <div className="flex items-center ml-4">
            <Calendar width="21px" height="20px" fill="#929292" />
            <span className="text-sm font-IRANYekanMedium text-navbarGray mr-2">
              {currentDate}
            </span>
          </div>
          <div className="flex items-center border-r border-r-navbarGray pr-2">
            <ClockIcon width="20px" height="20px" fill="#929292" />
            <span className="text-sm font-IRANYekanMedium text-navbarGray mr-2">
              {currentTime}
            </span>
          </div>
        </div>
        <div className="flex items-center">
          <div className="flex items-center relative">
            <div className="bg-adminColor w-[30px] h-[30px] min-h-[30px] min-w-[30px] rounded-full flex items-center justify-center ml-3">
              <span className="text-sm font-IRANYekanExtra text-white">A</span>
            </div>
            <span className="font-IRANYekanBold text-base text-adminColor ml-4">
            ادمین اصلی
            </span>

            <div onClick={() => setShowDetailBox(!showDetailBox)} className="hover:cursor-pointer">
              <FaCaretDown fill="#395953" fontSize="25px" />
            </div>
          </div>
          {showDetailBox ? (
            <div className="bg-white w-[260px] h-[120px] absolute left-[50px] top-[55px] rounded-xl" id="detailBox">
              <div className="px-[10px] pt-[20px] pb-[10px] border-b border-b-[#e6e6e6] flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-IRANYekanBold text-sm text-black">
                    روزهای باقی‌مانده از اشتراک
                  </span>
                  <span className="font-IRANYekanMedium text-[10px] text-black">12 روز</span>
                </div>
                <img src={StarImg} className="w-[32px]" />
              </div>
              <Link to="" className="px-[10px] pt-[10px] pb-[10px] flex items-center justify-start">
                <ExitIcon />
                <span className="font-IRANYekanBold text-sm text-black mr-2">خروج از حساب کاربری</span>
              </Link>
            </div>
          ) : null}
        </div>
      </div>
      <div
        className="bg-white hidden h-[70px] w-full py-[20px] px-[30px] h800:px-[15px] xl:flex items-center justify-between"
      >
        <div className="flex items-center">
          <div className="ml-4 h800:ml-2 hover:cursor-pointer" onClick={handleMenuClickSmall}>
            <Menu width="28px" height="20px" fill="#929292" />
          </div>
          <div className="flex items-center ml-4">
            <Calendar width="21px" height="20px" fill="#929292" />
            <span className="text-sm font-IRANYekanMedium text-navbarGray mr-2">
              {currentDate}
            </span>
          </div>
          <div className="flex items-center border-r border-r-navbarGray pr-2">
            <ClockIcon width="20px" height="20px" fill="#929292" />
            <span className="text-sm font-IRANYekanMedium text-navbarGray mr-2">
              {currentTime}
            </span>
          </div>
        </div>
        <div className="flex items-center">
          <div className="flex items-center relative">
            <div className="bg-adminColor h800:hidden w-[30px] h-[30px] min-h-[30px] min-w-[30px] rounded-full flex items-center justify-center ml-3">
              <span className="text-sm font-IRANYekanExtra text-white">A</span>
            </div>
            <span className="font-IRANYekanBold text-base h800:text-sm text-adminColor ml-4 h800:ml-2">
            ادمین اصلی
            </span>

            <div onClick={() => setShowDetailBox(!showDetailBox)} className="hover:cursor-pointer">
              <FaCaretDown fill="#395953" fontSize="25px" />
            </div>
          </div>
          {showDetailBox ? (
            <div className="bg-white w-[260px] h-[120px] absolute left-[50px] top-[55px] rounded-xl" id="detailBox">
              <div className="px-[10px] pt-[20px] pb-[10px] border-b border-b-[#e6e6e6] flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-IRANYekanBold text-sm text-black">
                    روزهای باقی‌مانده از اشتراک
                  </span>
                  <span className="font-IRANYekanMedium text-[10px] text-black">12 روز</span>
                </div>
                <img src={StarImg} className="w-[32px]" />
              </div>
              <Link to="" className="px-[10px] pt-[10px] pb-[10px] flex items-center justify-start">
                <ExitIcon />
                <span className="font-IRANYekanBold text-sm text-black mr-2">خروج از حساب کاربری</span>
              </Link>
            </div>
          ) : null}
        </div>
        {openMenu ? <MainAdminSidebarSmall setShowModal={setOpenMenu} /> : null} 
      </div>
    </>
  );
};

export default MainAdminNavbar;
