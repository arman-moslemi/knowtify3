import React, { useState, useEffect } from 'react';
import { CloudIcon, TimeIcon } from "../../../assets/icon";
import { FaCaretDown } from "react-icons/fa";
import { axiosReq } from "../../../commons/axiosReq";
import DatePicker from "react-multi-date-picker"
import Cookies from "universal-cookie";
import { useTranslation } from "react-i18next";
// داده های ابر کلمات
const wordCloud = [
  { word: "قانون تجارت الکترونیک", size: 'text-xl', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'جمهوری اسلامی ایران', size: 'text-xl', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'مسعود پزشکیان', size: 'text-4xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'کاربران', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'مصر', size: 'text-xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'مبادلات الکترونیکی', size: 'text-xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'ناشران خبر', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'فیلترینگ خبر', size: 'text-2xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'دولت چهاردهم', size: 'text-xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'دکتر پزشکیان', size: 'text-4xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'دولت ایران', size: 'text-2xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'منبع خبر', size: 'text-xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'مجلس و شورای اسلامی', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'واتساپ', size: 'text-3xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'گوگل پلی', size: 'text-xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'شورای عالی فضای مجازی', size: 'text-2xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
];


// تابع برای تصادفی کردن ترتیب کلمات
const shuffleArray = (array) => {
  let shuffledArray = [...array];
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }
  return shuffledArray;
};

const WordCloudComponent = () => {

  const { t, i18n } = useTranslation("analytics");
   const isFA = (i18n.language || "fa").startsWith("fa");
   const dir = isFA ? "rtl" : "ltr";
  const toggleTimeDropdown = () => {
    setIsTimeDropdownOpen(!isTimeDropdownOpen);
  };
  const [isTextVisible, setIsTextVisible] = useState(true);
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState(t("ranges.last30"));
  const [isLocationDropDown, setIsLocationDropDown] = useState(false);
  const cookies = new Cookies();
  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null); // Date | null
  const [toDate, setToDate] = useState(null);     // Date | null
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [data, setData] = useState("");
  const [showToPicker, setShowToPicker] = useState(false);

  const projectId = cookies.get("projectId");

  const [filters, setFilters] = useState({
    started_at: "",
    finished_at: "",
    sources: [],
    sentiment: [],
    tags: [],
    author_score_min: 0,
    author_score_max: 0,
    sort: ""
  });

  const getData = async () => {
    console.log(55);

    console.log(filters.started_at);
    console.log(filters.finished_at);
    try {
      const response = await axiosReq(`analysis/words-cloud/${projectId}`, "post",
        {
          start_date: filters.started_at + " " + "00:00:00.000",
          finish_date: filters.finished_at + " " + "23:59:59.000",
        }
      );
      console.log("Response from API5:");
      console.log(response);

      if (response?.status === 200 || response?.status === 204) {
        const scores = response?.data?.map(item => item?.score) || [];
        scores.sort((a, b) => a - b);

        const lower = scores[Math.floor(scores.length * 0.1)];
        const upper = scores[Math.floor(scores.length * 0.9)];
        const step = (upper - lower) / 4;

        const prot = response?.data?.map(item => {
          const score = item?.score ?? 0;

          let size, font;
          if (score <= lower + step) {
            size = "text-xl";
            font = "font-IRANYekanMedium";
          } else if (score <= lower + 2 * step) {
            size = "text-2xl";
            font = "font-IRANYekanExtra";
          } else if (score <= lower + 3 * step) {
            size = "text-3xl";
            font = "font-IRANYekanExtra";
          } else {
            size = "text-4xl";
            font = "font-IRANYekanExtra";
          }

          return {
            word: item.word,
            size,
            font,
            color: "text-midGray",
          };
        });

        setData(prot);
      }

    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };
  useEffect(() => {
    // set default range = 7 days ago until today
    const range = getPredefinedRange("30 روز گذشته");
    if (range) {
      applyRangeToFilter(range.start, range.end);
      setSelectedTimeRange("30 روز گذشته");
    }
  }, []); // run only once when component mounts
  useEffect(() => {
    getData();
  }, [filters]);

  // --- Helpers: تاریخ ---
  const startOfDay = (d) => {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  };
  const endOfDay = (d) => {
    const x = new Date(d);
    x.setHours(23, 59, 59, 999);
    return x;
  };
  const formatFa = (d) => {
    if (!d) return "";
    try { return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "2-digit", day: "2-digit" }).format(d); }
    catch { return ""; }
  };
  // خروجی برای API: YYYY-MM-DD
  const formatDateForAPI = (date) => date.toISOString().slice(0, 10);

  // ست‌کردن روی فیلتر والد
  const applyRangeToFilter = (start, end) => {
    console.log(444)
    console.log(start)
    // به تاریخ روزانه normalize می‌کنیم
    const s = startOfDay(start);
    const e = endOfDay(end);

    setFilters((prev) => ({
      ...prev,
      started_at: formatDateForAPI(s),
      finished_at: formatDateForAPI(e),
    }));
  };

  const applyCustomRange = () => {
    if (!fromDate || !toDate) return;

    let s = fromDate;
    let e = toDate;

    if (s > e) [s, e] = [e, s];

    setSelectedTimeRange(`${s} تا ${e}`);
    applyRangeToFilter(s, e);

    setIsTimeDropdownOpen(false);
    setIsCustomOpen(false);
    setShowFromPicker(false);
    setShowToPicker(false);
  };


  // بازه‌های از پیش تعریف‌شده
  const getPredefinedRange = (key) => {
    const now = new Date();
    switch (key) {
      case "today":
        return { start: startOfDay(now), end: endOfDay(now) };
      case "yesterday": {
        const y = new Date(now);
        y.setDate(y.getDate() - 1);
        return { start: startOfDay(y), end: endOfDay(y) };
      }
      case "last7": {
        const s = new Date(now);
        s.setDate(s.getDate() - 6);
        return { start: startOfDay(s), end: endOfDay(now) };
      }
      case "last30": {
        const s = new Date(now);
        s.setDate(s.getDate() - 29);
        return { start: startOfDay(s), end: endOfDay(now) };
      }
      default:
        return null;
    }
  };
   useEffect(() => {
      const range = getPredefinedRange("last30");
      if (range) {
        applyRangeToFilter(range.start, range.end);
        setSelectedTimeRange(t("ranges.last30"));
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
  // انتخاب بازه آماده/دلخواه
  const handleTimeRangeSelect = (key) => {
    if (key !== "custom") {
      setSelectedTimeRange(t(`ranges.${key}`));
      setIsCustomOpen(false);
      setShowFromPicker(false);
      setShowToPicker(false);
      setIsTimeDropdownOpen(false);
      const range = getPredefinedRange(key);
      if (range) applyRangeToFilter(range.start, range.end);
      return;
    }
    // custom
    setIsCustomOpen(true);
    setIsTimeDropdownOpen(true);
    setShowFromPicker(true);
  };

  const cancelCustomRange = () => {
    setIsCustomOpen(false);
    setShowFromPicker(false);
    setShowToPicker(false);
  };

  // ریست فیلترها (دکمه «حذف فیلترها»)
  const clearFilters = () => {
    setSelectedTimeRange("7 روز گذشته");
    setFromDate(null);
    setToDate(null);
    setIsCustomOpen(false);
    setIsTimeDropdownOpen(false);
    // پاک کردن تاریخ‌ها در فیلتر والد
    setFilters((prev) => ({
      ...prev,
      started_at: "",
      finished_at: "",
      // در صورت تمایل می‌تونی بقیه فیلدها رو هم ریست کنی:
      // sources: [],
      // sentiment: [],
      // tags: [],
      // author_score_min: 0,
      // author_score_max: 0,
      // sort: ""
    }));
  };

  return (
    <>
      <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
        <div className="flex items-center">
          <CloudIcon fill="#c1c1c1" />
          <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"}`}>
  {t("title7")}
</span>
        </div>

        <div className={`flex items-center b1115:justify-start b1115:ml-8 ${isTextVisible ? "justify-between" : "justify-center"}  `}>
          <div className="flex items-center b1115:ml-4 ml-2">
            <TimeIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
            {isTextVisible && (
  <span className={`font-IRANYekanBold text-base text-black ${isFA ? "mr-2" : "ml-2"}`}>
    {t("pick.label")}
  </span>
)}
          </div>

          {isTextVisible && (
                     <div className="relative">
                       {/* دکمه انتخاب بازه */}
                       <div
                className={`border border-midGray rounded-[5px] min-w-[145px] w-auto h-[35px] ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} text-midGray px-[10px] flex items-center justify-between cursor-pointer bg-white`}
                onClick={toggleTimeDropdown}
                       >
                         <span className="text-midGray ">{selectedTimeRange}</span>
                         <FaCaretDown fill="#c1c1c1" />
                       </div>
         
                       {/* لیست بازه‌ها */}
                       {isTimeDropdownOpen && (
                          <div className="absolute left-0 mt-0 w-[220px] bg-white rounded-md shadow-dropbox-shadow z-50">
                          <ul className="max-h-[240px] overflow-auto">
              <li onClick={() => handleTimeRangeSelect("today")}     className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.today")}</li>
              <li onClick={() => handleTimeRangeSelect("yesterday")} className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.yesterday")}</li>
              <li onClick={() => handleTimeRangeSelect("last7")}     className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.last7")}</li>
              <li onClick={() => handleTimeRangeSelect("last30")}    className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.last30")}</li>
              <li onClick={() => handleTimeRangeSelect("custom")}    className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} ${isCustomOpen ? "bg-gray-50" : ""}`}>{t("ranges.custom")}</li>
            </ul>
         
                           {/* ساب‌منو: باکس سفید سمت راست دراپ‌دان */}
                             {isCustomOpen && (
                                                                         <div className={`absolute top-0 ${isFA? "left-[calc(100%+8px)]": "right-[calc(100%+8px)]"} w-[360px] bg-white rounded-md shadow-xl z-50 p-4`}>
                                                                           <div className="absolute top-3 -left-2 w-0 h-0 border-y-[8px] border-y-transparent border-r-[8px] border-r-white drop-shadow" />
                                                                           <div className="font-IRANYekanBold text-gray-500 mb-2">{t("custom.title")}</div>
                                                     
                                                                           <div className="flex items-center gap-3">
                                                                             <div className="flex-1">
                                                                               <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">{t("custom.from")}</label>
                                                                               <DatePicker
                                                                                 show={showFromPicker}
                                                                                 onChange={(d) => {
                                                                                   if (!d) return;
                                                                                   const f = d.format("YYYY-MM-DD");
                                                                                   setFromDate(f);
                                                                                   setShowFromPicker(false);
                                                                                   setShowToPicker(true);
                                                                                 }}
                                                                                 inputAttributes={{ placeholder: t("custom.from") }}
                                                                                 inputClass={`w-full h-[38px] border border-gray-300 ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]`}
                                                                               />
                                                                             </div>
                                                     
                                                                             <div className="flex-1">
                                                                               <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">{t("custom.to")}</label>
                                                                               <DatePicker
                                                                                 show={showToPicker}
                                                                                 onChange={(d) => {
                                                                                   if (!d) return;
                                                                                   const f = d.format("YYYY-MM-DD");
                                                                                   setToDate(f);
                                                                                   setShowToPicker(false);
                                                                                 }}
                                                                                 inputAttributes={{ placeholder: t("custom.to") }}
                                                                                 inputClass={`w-full h-[38px] border border-gray-300 ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]`}
                                                                               />
                                                                             </div>
                                                                           </div>
                                                     
                                                                           <div className="flex justify-end gap-2 mt-4">
                                                                             <button onClick={applyCustomRange} disabled={!fromDate || !toDate} className="px-3 py-1.5 rounded-md text-sm bg-mainColor font-IRANYekanBold hover:bg-bronzs text-white disabled:opacity-50">
                                                                               {t("custom.apply")}
                                                                             </button>
                                                                             <button onClick={cancelCustomRange} className="px-3 py-1.5 rounded-md text-sm bg-gray-200 font-IRANYekanBold text-gray-700">
                                                                               {t("custom.cancel")}
                                                                             </button>
                                                                           </div>
                                                                         </div>
                                                                       )}
                         </div>
                       )}
                     </div>
                   )}
        </div>
      </div>

      {/* باکس ابر کلمات */}
      <div className="p-4 rounded-lg bg-white w-full">
        <div className="flex flex-wrap justify-center gap-3 py-[20px]">
          {shuffleArray(data).map((item, index) => (
            <span
              key={index}
              className={`cursor-pointer hover:text-mainColor ${item.color} transition-all ${item.size} ${item.font}`}
            >
              {item.word}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default WordCloudComponent;
