import { useState, useEffect } from "react";
import { Menu, ClockIcon, SettingIcon, Calendar, ExitIcon } from "../../../assets/icon/index";
import { InputWithIcon } from "../../General";
import { FaSearch, FaCaretDown } from "react-icons/fa";
import StarImg from "../../../assets/img/StarImg.png";
import { Link, useLocation } from "react-router-dom";
import DashboardSidebarSmall from "../Sidebar/DashboardSidebarSmall";
import Cookies from "universal-cookie";
import axios from "axios";
import { apiUrl } from "../../../commons/inFormTypes";
const DashbaordNavbar = ({ onMenuClick }) => {
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [showDetailBox, setShowDetailBox] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State برای کنترل باز یا بسته بودن منو
  const [menuOpen, setMenuOpen] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [avatarLetter, setAvatarLetter] = useState("؟");
  const cookies = new Cookies();

  // کمک‌تابع‌ها
  const deriveAvatar = (nameOrEmail) => {
    const s = (nameOrEmail || "").trim();
    if (!s) return "؟";
    // اولین کاراکتر غیر فاصله (برای فارسی/لاتین)
    const ch = s[0];
    // برای لاتین، حروف بزرگ
    return /[a-z]/i.test(ch) ? ch.toUpperCase() : ch;
  };

  const updateNameFromValues = (name, email) => {
    const finalName = name || email || "کاربر";
    setDisplayName(finalName);
    setAvatarLetter(deriveAvatar(finalName));
  };

  const fetchProfile = async (token) => {
    try {
      const res = await axios.get(apiUrl + "user", {
        headers: { Authorization: token },
      });
      const p = res?.data || {};
      const fullName =
        p.full_name ||
        p.name ||
        [p.first_name, p.last_name].filter(Boolean).join(" ").trim();
      if (fullName) {
        cookies.set("displayName", fullName, { path: "/" });
        updateNameFromValues(fullName, cookies.get("email"));
      } else {
        updateNameFromValues("", cookies.get("email"));
      }
    } catch (e) {
      // اگر خطا بود، حداقل ایمیل را نمایش بده
      updateNameFromValues("", cookies.get("email"));
    }
  };

  // بارگذاری نام کاربر از کوکی/پروفایل
  useEffect(() => {
    const name = cookies.get("displayName");
    const email = cookies.get("email");
    const token = cookies.get("token");
    if (name) {
      updateNameFromValues(name, email);
    } else if (token) {
      fetchProfile(token);
    } else {
      updateNameFromValues("", email);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // زمان/تاریخ
  useEffect(() => {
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
    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

  const handleMenuClick = () => {
    setIsMenuOpen((v) => !v);
    onMenuClick && onMenuClick();
  };

  const handleMenuClickSmall = () => setMenuOpen((v) => !v);

  const location = useLocation();
  const shouldReducePadding = location.pathname.includes("projects");

  return (
    <>
      <div
        className="bg-white h-[70px] xl:hidden w-full py-[20px] pl-[50px]  flex items-center justify-between"
        style={{ paddingRight: shouldReducePadding ? "50px" : isMenuOpen ? "120px" : "300px" }}
      >
        <div className="flex items-center">
          {!location.pathname.includes("/dashboard/projects") && (
            <div className="ml-4 hover:cursor-pointer" onClick={handleMenuClick}>
              <Menu width="28px" height="20px" fill="#929292" />
            </div>
          )}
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
          {/* <div id="myRounded">
            <InputWithIcon
              icon={<FaSearch />}
              placeholder="جستجو کنید ..."
              type="text"
              width="300px"
              marginBlock="20px"
              iconColor="#ced6e3"
            />
          </div> */}
          <Link to="/dashboard/userSetting" className="mx-4">
            <SettingIcon width="30px" height="30px" fill="#929292" />
          </Link>
          <div className="flex items-center relative">
            <div className="bg-secondColor w-[30px] h-[30px] min-h-[30px] min-w-[30px] rounded-full flex items-center justify-center ml-3">
              <span className="text-sm font-IRANYekanExtra text-white">{avatarLetter}</span>
            </div>
            <span className="font-IRANYekanBold text-base text-secondColor ml-4">
              {displayName}
            </span>

            <div onClick={() => setShowDetailBox(!showDetailBox)} className="hover:cursor-pointer">
              <FaCaretDown fill="#2e3f59" fontSize="25px" />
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
              <Link to="/login" className="px-[10px] pt-[10px] pb-[10px] flex items-center justify-start">
                <ExitIcon />
                <span className="font-IRANYekanBold text-sm text-black mr-2">خروج از حساب کاربری</span>
              </Link>
            </div>
          ) : null}
        </div>
      </div>
      <div
        className="bg-white hidden h-[70px] z940:h-[102px] z940:sm:h-[142px] w-full py-[20px] pl-[50px] xl:pl-[25px] xl:pr-[25px] xl:flex items-center justify-between z940:flex-wrap"

      >
        <div className="flex items-center ml-2 z940:w-full z940:ml-0 z940:justify-between">
          <div className="ml-4 hover:cursor-pointer" onClick={handleMenuClickSmall}>
            <Menu width="28px" height="20px" fill="#929292" />
          </div>
          <div className="flex items-center">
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
        </div>
        <div className="flex items-center z940:w-full z940:mt-4 z940:justify-between sm:flex-col-reverse">
          <div className="sm:w-[100%] sm:flex sm:justify-end" id="myRounded">
            <InputWithIcon
              icon={<FaSearch />}
              placeholder="جستجو کنید ..."
              type="text"
              width="300px"

              iconColor="#ced6e3"
            />
          </div>
          <div className="flex sm:w-[100%] sm:justify-between sm:mb-3 items-center">
            <Link to="/dashboard/userSetting" className="mx-4 sm:mx-0">
              <SettingIcon width="30px" height="30px" fill="#929292" />
            </Link>
            <div className="flex items-center relative">
              <div className="bg-secondColor w-[30px] h-[30px] min-h-[30px] min-w-[30px] rounded-full flex items-center justify-center ml-3">
                <span className="text-sm font-IRANYekanExtra text-white">{avatarLetter}</span>
              </div>
              <span className="font-IRANYekanBold text-base text-secondColor ml-4">
                {displayName}
              </span>

              <div onClick={() => setShowDetailBox(!showDetailBox)} className="hover:cursor-pointer">
                <FaCaretDown fill="#2e3f59" fontSize="25px" />
              </div>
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

        {menuOpen ? <DashboardSidebarSmall setShowModal={setMenuOpen} /> : null}
      </div>
    </>
  );
};

export default DashbaordNavbar;
