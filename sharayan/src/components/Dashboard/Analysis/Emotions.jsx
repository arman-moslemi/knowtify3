import { EmotionIcon, TimeIcon } from "../../../assets/icon";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from "react";
import Cookies from "universal-cookie";
import DateRangePicker from "../All/DateRangePicker";
import { axiosReq } from "../../../commons/axiosReq";
import jalaali from "jalaali-js";
import { FaCaretDown } from "react-icons/fa";

import DatePicker from "react-multi-date-picker"
import { useTranslation } from "react-i18next";
const Emotions = ({ id, stDate, enDate, timeRange, onLabelChange }) => {
  const { t, i18n } = useTranslation("analytics");
  const isFA = (i18n.language || "fa").startsWith("fa");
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

  const projectId = id ? id : cookies.get("projectId");

  // const handleTimeRangeSelect = (timeRange) => {
  //   setSelectedTimeRange(timeRange);
  //   setIsTimeDropdownOpen(false);
  // };
  const toggleTimeDropdown = () => {
    setIsTimeDropdownOpen(!isTimeDropdownOpen);
  };

  const [filters, setFilters] = useState({
    started_at: stDate ? stDate : "",
    finished_at: enDate ? enDate : "",
    sources: [],
    sentiment: [],
    tags: [],
    author_score_min: 0,
    author_score_max: 0,
    sort: ""
  });

  const toJalali = (gDateStr) => {
    if (!gDateStr) return "";
    const [gy, gm, gd] = gDateStr.split("-").map(Number); // "2025-08-18"
    const { jy, jm, jd } = jalaali.toJalaali(gy, gm, gd);
    return `${jy}/${String(jm).padStart(2, "0")}/${String(jd).padStart(2, "0")}`;
  };

  const getData = async (start, end) => {
    console.log(55);

    console.log(filters.started_at);
    console.log(filters.finished_at);
    try {
      const response = await axiosReq(`analysis/mentions-sentiment-count/${projectId}`, "post",
        {
          start_date: start ? start : filters.started_at + " " + "00:00:00.000",
          finish_date: end ? end : filters.finished_at + " " + "23:59:59.000",
        }
      );
      console.log("Response from API:");
      console.log(response);

      if (response?.status === 200 || response?.status === 204) {
        var prot = []

        response.data?.mentions?.map((item, index) => {
          console.log(88)

          prot.push({
            name: toJalali(item?.date?.split("T")[0]),
            positive: item.positive,
            negative: item.negative,
            neutral: item.neutral
          });


        })
        setData(prot);
        // const data = response?.data || [];
        // setData(data);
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

  useEffect(() => {
    getData(stDate, enDate);
    if (timeRange) {
      setSelectedTimeRange(timeRange);
    }
  }, [stDate, enDate]);

  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      started_at: stDate ? (stDate.slice(0, 10) || stDate) : "",
      finished_at: enDate ? (enDate.slice(0, 10) || enDate) : ""
    }));
  }, [stDate, enDate]);

  // const data = [
  //   {
  //     name: '29 آذر',
  //     مثبت: 60,
  //     منفی: 280,
  //     خنثی: 40,
  //     amt: 2400,
  //   },
  //   {
  //     name: '30 آذر',
  //     مثبت: 70,
  //     منفی: 20,
  //     خنثی: 50,
  //     amt: 2210,
  //   },
  //   {
  //     name: '1 دی',
  //     مثبت: 236,
  //     منفی: 127,
  //     خنثی: 67,
  //     amt: 2290,
  //   },
  //   {
  //     name: '2 دی',
  //     مثبت: 160,
  //     منفی: 20,
  //     خنثی: 100,
  //     amt: 2000,
  //   },
  //   {
  //     name: '3 دی',
  //     مثبت: 20,
  //     منفی: 70,
  //     خنثی: 30,
  //   },
  //   {
  //     name: '4 دی',
  //     مثبت: 126,
  //     منفی: 70,
  //     خنثی: 50,
  //     amt: 2500,
  //   },
  //   {
  //     name: '5 دی',
  //     مثبت: 290,
  //     منفی: 120,
  //     خنثی: 80,
  //     amt: 2100,
  //   },
  // ];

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
  const toEn = (v) => {
    console.log(22)
    console.log(v)
    if (v === null || v === undefined) return v;
    const s = String(v);
    if (isFA) {

      return s.replace(/[0-9]/g, d => String.fromCharCode(d.charCodeAt(0) + 0x06F0 - 48));
    }
    else {

      return s.replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06F0))
        .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660));;

    }
  };


  const enDigitsStyle = {
    fontFamily: 'Arial, Tahoma, sans-serif',
    fontFeatureSettings: '"ss01" 0, "ss02" 0, "ss03" 0', // خاموش‌کردن حالت اعداد فارسی در بعضی فونت‌ها
    direction: 'ltr',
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
      case "today": return { start: startOfDay(now), end: endOfDay(now) };
      case "yesterday": { const y = new Date(now); y.setDate(y.getDate() - 1); return { start: startOfDay(y), end: endOfDay(y) }; }
      case "last7": { const s = new Date(now); s.setDate(s.getDate() - 6); return { start: startOfDay(s), end: endOfDay(now) }; }
      case "last30": { const s = new Date(now); s.setDate(s.getDate() - 29); return { start: startOfDay(s), end: endOfDay(now) }; }
      default: return null;
    }
  };
  useEffect(() => {
    const range = getPredefinedRange("last30");
    if (range) {
      applyRangeToFilter(range.start, range.end);
      setSelectedTimeRange(t("ranges.last30"));
    }
  }, []);
  // انتخاب بازه آماده/دلخواه
  const handleTimeRangeSelect = (key) => {
    if (key !== "custom") {
      setSelectedTimeRange(t(`ranges.${key}`));
      setIsCustomOpen(false); setShowFromPicker(false); setShowToPicker(false); setIsTimeDropdownOpen(false);
      const range = getPredefinedRange(key);
      if (range) applyRangeToFilter(range.start, range.end);
      return;
    }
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
          <EmotionIcon fill="#c1c1c1" />
          <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"}`}>
            {t("title")}
          </span>
        </div>
        <DateRangePicker
          filters={filters}
          setFilters={setFilters}
          timeRange={timeRange}
          onLabelChange={onLabelChange}
          propagateToParent={false}
        />
      </div>

      <div className={`${isFA ? "fa-digit-chart" : "en-digit-chart"} p-[10px] xs:p-0 my-[30px]`} style={{ width: "100%", height: "300px", fontFamily: isFA ? 'IRANYekanBold' : 'Times New Roman' }}>
        <ResponsiveContainer
          width="100%"
          height="100%"
          style={{ ...enDigitsStyle, fontSize: 14 }}
        >
          <LineChart
            data={data}
            style={{ ...enDigitsStyle, fontSize: 14 }}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid />
            <XAxis
              dataKey="name"
              tickFormatter={toEn}
              tick={{ fontFamily: 'Inter, "Segoe UI", Arial, IRANYekan, sans-serif', fontSize: 12 }}
            />
            <YAxis
              tickFormatter={toEn}
              tickMargin={40}
              tick={{ fontFamily: 'Inter, "Segoe UI", Arial, IRANYekan, sans-serif', fontSize: 12 }}
            />

            <Tooltip
              formatter={(value, name) => [toEn(value), name]}
              labelFormatter={toEn}
              wrapperStyle={{ fontFamily: 'Inter, "Segoe UI", Arial, sans-serif' }}
              contentStyle={{ fontFamily: 'Inter, "Segoe UI", Arial, sans-serif', fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontFamily: 'IRANYekan, sans-serif', fontSize: 12 }} />


            <Line type="monotone" dataKey="positive" name={t("series.positive")} stroke="#11b36d" />
            <Line type="monotone" dataKey="negative" name={t("series.negative")} stroke="#f42332" />
            <Line type="monotone" dataKey="neutral" name={t("series.neutral")} stroke="#c1c1c1" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default Emotions;
