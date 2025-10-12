import React, { useState, useEffect } from 'react';
import { HashtagIcon, TimeIcon } from "../../../assets/icon";
import { FaCaretDown } from "react-icons/fa";
import { axiosReq } from "../../../commons/axiosReq";
import DatePicker from "react-multi-date-picker"
import DateRangePicker from "../All/DateRangePicker";
import jalaali from "jalaali-js";
import Cookies from "universal-cookie";
import { useTranslation } from "react-i18next";
// داده های ابر کلمات
const wordCloud = [
  { word: '#اخبار', size: 'text-2xl', font: 'font-IRANYekanMedium' },
  { word: '#طلا', size: 'text-xl', font: 'font-IRANYekanMedium' },
  { word: '#خبر', size: 'text-3xl', font: 'font-IRANYekanExtra' },
  { word: '#خبرفوری', size: 'text-lg', font: 'font-IRANYekanMedium' },
  { word: '#پزشکیان', size: 'text-4xl', font: 'font-IRANYekanExtra' },
  { word: '#ایران', size: 'text-4xl', font: 'font-IRANYekanExtra' },
  { word: '#فیلترینگ', size: 'text-2xl', font: 'font-IRANYekanExtra' },
  { word: '#رئیس_جمهور', size: 'text-4xl', font: 'font-IRANYekanExtra' },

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

const TrendingHashtags = () => {
  const { t, i18n } = useTranslation("analytics");
  const isFA = (i18n.language || "fa").startsWith("fa");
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
      const response = await axiosReq(`analysis/hashtags-cloud/${projectId}`, "post",
        {
          start_date: filters.started_at + " " + "00:00:00.000",
          finish_date: filters.finished_at + " " + "23:59:59.000",
        }
      );
      console.log("Response from API4:");
      console.log(response);

      if (response?.status === 200 || response?.status === 204) {
        if (response.data != null) {


          const counts = response?.data?.map(item => item?.count ?? 0) || [];
          counts.sort((a, b) => a - b);

          // Find 10th and 90th percentiles → ~80% of values
          const lower = counts[Math.floor(counts.length * 0.1)];
          const upper = counts[Math.floor(counts.length * 0.9)];

          // Avoid division by zero
          const step = (upper - lower) > 0 ? (upper - lower) / 4 : 1;

          const prot = response?.data?.map(item => {
            const count = item?.count ?? 0;

            let size, font;
            if (count <= lower + step) {
              size = "text-xl";
              font = `${isFA ? "font-IRANYekanMedium": "font-TimesNewRoman"}`;
            } else if (count <= lower + 2 * step) {
              size = "text-2xl";
              font = `${isFA ? "font-IRANYekanExtra": "font-TimesNewRoman"}`;
            } else if (count <= lower + 3 * step) {
              size = "text-3xl";
              font =`${isFA ? "font-IRANYekanExtra": "font-TimesNewRoman"}`;
            } else {
              size = "text-4xl";
              font = `${isFA ? "font-IRANYekanExtra": "font-TimesNewRoman"}`;
            }

            // ✅ handle sentiment color
            let color = "text-midGray"; // default (sentiment = 0)
            if (item?.sentiment === -1) {
              color = "text-red";
            } else if (item?.sentiment === 1) {
              color = "text-green"; // optional: if you want positive sentiment in green
            }

            return {
              word: `#${item.hashtag}`,
              size,
              font,
              color,
            };
          });

          setData(prot);
        }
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
      <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px] flex-wrap">
        <div className="flex items-center">
          <HashtagIcon fill="#c1c1c1" />
          <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"}`}>
            {t("title6")}
          </span>
        </div>

        <DateRangePicker filters={filters} setFilters={setFilters} />
      </div>

      {/* باکس ابر کلمات */}
      <div className="p-4 rounded-lg bg-white w-full">
        <div className="flex flex-wrap justify-center gap-3 py-[20px]">
          {shuffleArray(data).map((item, index) => (
            <span
              key={index}
              className={`cursor-pointer hover:text-mainColor ${item.color} transition-all ${isFA?"font-IRANYekanMedium" : "font-EnglishFont"} ${item.size} ${item.font}`}
            >
              {item.word}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default TrendingHashtags;
