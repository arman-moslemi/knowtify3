import { JenderIcon, TimeIcon } from "../../../assets/icon";
import Cookies from "universal-cookie";
import { FaCaretDown } from "react-icons/fa";
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Sector, ResponsiveContainer } from 'recharts';
import { axiosReq } from "../../../commons/axiosReq";
import DateRangePicker from "../All/DateRangePicker";
import jalaali from "jalaali-js";
import DatePicker from "react-multi-date-picker";
import { useTranslation } from "react-i18next";
import { defaultLanguage } from "../../../commons/inFormTypes";
import { Tooltip } from "recharts";

// const data = [
//   { name: 'تلگرام', value: 100, fill: '#00aced' },
//   { name: 'اینستاگرام', value: 200, fill: '#dd4b39' },
//   { name: 'توئیتر', value: 300, fill: '#000' },

// ];





const SourceBox = ({ id, stDate, enDate, timeRange, onLabelChange }) => {
  const { t, i18n } = useTranslation("analytics");
  const isFA = (i18n.language || "fa").startsWith("fa");




  const renderActiveShape = (props) => {


    const RADIAN = Math.PI / 180;
    const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent } = props;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? 'start' : 'end';

    const label = payload.displayName || payload.name; // name را قبلاً لوکال کرده‌ایم
    const percentText = t("chart.percent", { val: (percent * 100).toFixed(2) });

    return (
      <g>
        <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill} style={{ fontSize: '14px', fontWeight: 'bold' }}>
          {label}
        </text>
        <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius} startAngle={startAngle} endAngle={endAngle} fill={fill} />
        <Sector cx={cx} cy={cy} startAngle={startAngle} endAngle={endAngle} innerRadius={outerRadius + 6} outerRadius={outerRadius + 10} fill={fill} />
        <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" />
        <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
        <rect
          x={ex - (cos >= 0 ? 0 : 60)}
          y={ey - (cos >= 0 ? 20 : -5)}
          width={90 - (cos >= 0 ? 10 : 0)}
          height="50"
          fill="#f9f9f9"
          stroke="#ccc"
          rx="5"
          ry="5"
        />
       
          <text x={ex + (cos >= 0 ? 1 : -0.5) * 5} y={ey - (cos >= 0 ? 0 : -25)} textAnchor={textAnchor} fill="#000" style={{ fontSize: '14px', fontFamily: isFA ? 'IRANYekanBold' : 'Times New Roman' }}>
            {percentText}
          </text>
         
      </g>
    );
  };
  const [activeIndex, setActiveIndex] = useState(null);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };
  const onPieLeave = () => {
    if (data.length > 0) {
      const maxIndex = data.reduce(
        (maxIdx, item, idx, arr) =>
          item.value > arr[maxIdx].value ? idx : maxIdx,
        0
      );
      setActiveIndex(maxIndex);
    }
  };

  const colors = ['#FFb921', '#00FF00', '#0000FF', '#FFFF00'];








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
  const [data, setData] = useState([]);
  const [showToPicker, setShowToPicker] = useState(false);

  const projectId = id ? id : cookies.get("projectId");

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
  const getData = async (start, end) => {
    console.log(55);

    console.log(filters.started_at);
    console.log(filters.finished_at);
    try {
      const response = await axiosReq(`analysis/sources-count/${projectId}`, "post",
        {
          start_date: start ? start : filters.started_at + " " + "00:00:00.000",
          finish_date: end ? end : filters.finished_at + " " + "23:59:59.000",
        }
      );
      console.log("Response from API7:");
      console.log(response);

      if (response?.status === 200 || response?.status === 204) {
        var prot = []

        response?.data?.map((item, index) => {
          console.log(88)
          if (defaultLanguage === "en") {
            prot.push({
              name: item?.source,
              value: item?.count,
              fill: item?.source === "telegram" ? '#00aced' : item?.source === "instagram" ? '#ad3080' : item?.source === "twitter" ? '#000' : item?.source === "web" ? "#008000" :item?.source==="reddit"?"#ff4601": null,
            })
          }
          else {
            prot.push({
              name: item?.source === "telegram" ? 'تلگرام' : item?.source === "instagram" ? 'اینستاگرام' : item?.source === "twitter" ? ' توییتر' : item?.source === "web" ? "وب" :item?.source==="reddit"?"ردیت": null,
              value: item?.count,
              fill: item?.source === "telegram" ? '#00aced' : item?.source === "instagram" ? '#ad3080' : item?.source === "twitter" ? '#000' : item?.source === "web" ? "#008000" :item?.source==="reddit"?"#ff4601": null,
            })
          }
        })
        setData(prot);

        // 👉 find biggest slice and set activeIndex by default
        if (prot.length > 0) {
          const maxIndex = prot.reduce(
            (maxIdx, item, idx, arr) =>
              item.value > arr[maxIdx].value ? idx : maxIdx,
            0
          );
          setActiveIndex(maxIndex);
        }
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
      setIsCustomOpen(false);
      setShowFromPicker(false);
      setShowToPicker(false);
      setIsTimeDropdownOpen(false);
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
          <JenderIcon fill="#c1c1c1" />
          <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"}`}>
            {t("title3")}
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

      <div className="grid grid-cols-2 mt-[20px] px-[10px]">
        {[
          { key: "telegram", color: "#00aced" },
          { key: "instagram", color: "#ad3080" },
          { key: "twitter", color: "#000000" },
          { key: "reddit", color: "#ff4601" },
          { key: "web", color: "#008000" },
        ].map(item => (
          <div key={item.key} className="col-span-1 flex items-center my-1">
            <div className="w-[13px] h-[13px] rounded-full ml-1" style={{ backgroundColor: item.color }} />
            <span className="font-IRANYekanBold" style={{ color: item.color }}>{t(`legend.${item.key}`)}</span>
          </div>
        ))}
      </div>

      <div style={{ height: '350px', width: '100%', fontFamily: 'IRANYekan', marginTop: '-8%' }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              activeIndex={activeIndex}
              activeShape={renderActiveShape}
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              dataKey="value"
              onMouseEnter={onPieEnter}
              onMouseLeave={onPieLeave}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default SourceBox;
