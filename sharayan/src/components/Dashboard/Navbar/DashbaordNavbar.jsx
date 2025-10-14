import { useState, useEffect } from "react";
import { Menu, ClockIcon, SettingIcon, Calendar, ExitIcon } from "../../../assets/icon/index";
import { InputWithIcon } from "../../General";
import { FaSearch, FaCaretDown } from "react-icons/fa";
import StarImg from "../../../assets/img/StarImg.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import DashboardSidebarSmall from "../Sidebar/DashboardSidebarSmall";
import Cookies from "universal-cookie";
import axios from "axios";
import { apiUrl, defaultLanguage } from "../../../commons/inFormTypes";
import { useTranslation } from "react-i18next";
const DashbaordNavbar = ({ onMenuClick }) => {
  const { t, i18n } = useTranslation("userDashboard");
  const isFA = (i18n.language || "fa").startsWith("fa"); // ⬅️ برای راست‌چین
  const dir = isFA ? "rtl" : "ltr";
  const navigate = useNavigate();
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
      console.log(99)
      console.log(p.full_name)
      const fullName = p.full_name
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

      const locale = isFA ? "fa-IR" : "en-US";
      const options = { timeZone: "Asia/Tehran", hour12: !isFA };
      const timeFormatter = new Intl.DateTimeFormat(locale, {
        ...options,
        hour: "2-digit",
        minute: "2-digit",
      });
      const dateFormatter = new Intl.DateTimeFormat(locale, {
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
  }, [isFA]);

  const handleMenuClick = () => {
    setIsMenuOpen((v) => !v);
    onMenuClick && onMenuClick();
  };

  const handleMenuClickSmall = () => setMenuOpen((v) => !v);

  const location = useLocation();
  const shouldReducePadding = location.pathname.includes("projects");
  const handleLogout = async (e) => {
    e?.preventDefault?.();
    setShowDetailBox(false);
    const token = cookies.get("token");
    // تلاش برای اطلاع به سرور (اختیاری؛ خطا را نادیده بگیر)
    try {
      if (token) {
        const auth = token.startsWith("Bearer") ? token : `Bearer ${token}`;
        await axios.post(apiUrl + "sign-out", {}, {
          headers: { Authorization: auth }, 'X-Content-Type-Options': "nosniff",
          'X-XSS-Protection': "1; mode=block",
          "Referrer-Policy": "same-origin",
          "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
          "language": defaultLanguage,
        });
      }
    } catch (_) { }
    // پاک‌سازی کوکی‌ها
    ["token", "email", "user", "displayName", "company", "phoneNumber"].forEach(k =>
      cookies.remove(k, { path: "/" })
    );
    // اگر جایی هدر پیش‌فرض ست کردی، پاک کن (احتیاطی)
    try { delete axios.defaults.headers.common.Authorization; } catch { }
    // رفتن به لاگین
    navigate("/login", { replace: true });
  };
  const padValue =
    shouldReducePadding ? "50px" : isMenuOpen ? "120px" : "300px";
  return (
    <>
      <div
        dir={dir}
        className={`bg-white h-[70px]  w-full py-[20px] ${isFA ? "pl-[50px] xl:hidden" : "pr-[30px] xl:hidden"} flex items-center justify-between`}
        style={{
          ...(dir === "rtl"
            ? { paddingRight: padValue }
            : { paddingLeft: padValue }),
        }}
      >
        <div className="flex items-center">
          {!location.pathname.includes("/dashboard/projects") && (
            <div className="ml-4 hover:cursor-pointer" onClick={handleMenuClick}>
              <Menu width="28px" height="20px" fill="#929292" />
            </div>
          )}
          <div className={`flex items-center ${isFA ? "ml-4" : "mr-4 ml-4"}`}>
            <Calendar width="21px" height="20px" fill="#929292" />
            <span className={`text-sm  text-navbarGray ${isFA ? "mr-2 font-IRANYekanMedium" : "ml-2 font-EnglishFont"}`}>
              {currentDate}
            </span>
          </div>
          <div className={`flex items-center  ${isFA ? "pr-2 border-r border-r-navbarGray" : "pl-2 border-l border-l-navbarGray"} `}>
            <ClockIcon width="20px" height="20px" fill="#929292" />
            <span className={`text-sm  text-navbarGray ${isFA ? "mr-2 font-IRANYekanMedium" : "ml-2 font-EnglishFont"}`}>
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
              {cookies?.get("user")?.fullName}
              {/* {displayName} */}
            </span>

            <div onClick={() => setShowDetailBox(!showDetailBox)} className="hover:cursor-pointer">
              <FaCaretDown fill="#2e3f59" fontSize="25px" />
            </div>
          </div>
          {showDetailBox ? (
            <div className={`bg-white w-[260px] h-[120px] absolute ${isFA ? "left-[50px]" : "right-[50px]"} top-[55px] rounded-xl`} id="detailBox">
              <div className={`px-[10px] pt-[20px] pb-[10px] border-b border-b-[#e6e6e6] flex ${isFA ? "flex-row" : "flex-row-reverse"} items-center justify-between`}>
                <div className="flex flex-col">
                  <span className="font-IRANYekanBold text-sm text-black">
                    {/* {t("subscription.days_left_title")} */}
                    {cookies?.get("user")?.fullName}
                  </span>
                  <span className={`${isFA ? "font-IRANYekanMedium  text-[10px]" : "font-EnglishFont  text-[14px]"}  text-black`}>
                    {t("subscription.days_left_value", { count: 12 })}
                  </span>
                </div>
                <img src={StarImg} className="w-[32px]" alt="" />
              </div>
              <Link to="/login" onClick={handleLogout} className="px-[10px] pt-[10px] pb-[10px] flex items-center justify-start">
                <ExitIcon />
                <span className="font-IRANYekanBold text-sm text-black mr-2">
                  {t("auth.logout")}
                </span>
              </Link>
            </div>
          ) : null}
        </div>
      </div>
      <div
        className={`bg-white  hidden  h-[70px] z940:h-[102px] z940:sm:h-[142px] z940:sm:q339:h-[182px] w-full py-[20px] pl-[50px] xl:pl-[25px] xl:pr-[25px] xl:flex items-center justify-between z940:flex-wrap`}

      >
        <div className={`flex items-center  ${isFA ? "ml-2" : "mr-4 q339:mr-0 q339:flex-col-reverse q339:items-start"} z940:w-full z940:ml-0 z940:justify-between`}>
          {!location.pathname.includes("/dashboard/projects") && (
            <div className={`${isFA ? "ml-4" : "q339:mt-4"} hover:cursor-pointer`} onClick={handleMenuClickSmall}>
              <Menu width="28px" height="20px" fill="#929292" />
            </div>
          )}
          <div className="flex items-center">
            <div className={`flex items-center ${isFA ? "ml-4" : "mr-4 ml-4 q339:ml-0"}`}>
              <Calendar width="21px" height="20px" fill="#929292" />
              <span className={`text-sm ${isFA ? "mr-2 font-IRANYekanMedium" : "ml-2 font-EnglishFont"}  text-navbarGray `}>
                {currentDate}
              </span>
            </div>
            <div className={`flex items-center  ${isFA ? "pr-2 border-r border-r-navbarGray" : "pl-2 border-l border-l-navbarGray"}`}>
              <ClockIcon width="20px" height="20px" fill="#929292" />
              <span className={`text-sm ${isFA ? "mr-2 font-IRANYekanMedium" : "ml-2 font-EnglishFont"} text-navbarGray `}>
                {currentTime}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center z940:w-full z940:mt-4 z940:justify-between sm:flex-col-reverse">
          <div className={`sm:w-[100%] ${isFA ? "sm:flex" : "hidden"}  sm:justify-end`} id="myRounded">
            <InputWithIcon
              icon={<FaSearch />}
              placeholder={t('userDashboard.serach.placeholder')}
              type="text"
              width="300px"

              iconColor="#ced6e3"
            />
          </div>
          <div className={`flex ${isFA ? "sm:w-[100%] sm:justify-between sm:mb-3" : "z940:w-[100%] z940:justify-between z940:mb-3"}  items-center`}>
            <Link to="/dashboard/userSetting" className={` ${isFA ? "mx-4 sm:mx-1" : ""} `}>
              <SettingIcon width="30px" height="30px" fill="#929292" />
            </Link>
            <div className="flex items-center relative">
              <div className="bg-secondColor w-[30px] h-[30px] min-h-[30px] min-w-[30px] rounded-full flex items-center justify-center ml-3">
                <span className="text-sm font-IRANYekanExtra text-white">{avatarLetter}</span>
              </div>
              <span className={`font-IRANYekanBold text-base text-secondColor  ${isFA ? "ml-4" : "ml-3 mr-1"}`}>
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
                    {t('subscription.days_left_title')}
                  </span>
                  <span className={`${isFA ? "font-IRANYekanMedium" : "font-EnglishFont"} text-[10px] text-black`}> {t('subscription.days_left_value')}</span>
                </div>
                <img src={StarImg} className="w-[32px]" />
              </div>
              <div onClick={handleLogout} className="px-[10px] pt-[10px] pb-[10px] flex items-center justify-start">
                <ExitIcon />
                <span className="font-IRANYekanBold text-sm text-black mr-2">{t('auth.logout')}</span>
              </div>
            </div>
          ) : null}
        </div>

        {menuOpen ? <DashboardSidebarSmall setShowModal={setMenuOpen} /> : null}
      </div>
    </>
  );
};

export default DashbaordNavbar;
