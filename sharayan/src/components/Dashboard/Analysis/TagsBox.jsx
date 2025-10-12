import { TagsIcon, TimeIcon } from "../../../assets/icon";
import Cookies from "universal-cookie";
import { FaCaretDown } from "react-icons/fa";
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Sector, ResponsiveContainer } from 'recharts';
import { axiosReq } from "../../../commons/axiosReq";
import DateRangePicker from "../All/DateRangePicker";
import jalaali from "jalaali-js";
import DatePicker from "react-multi-date-picker";
import { useTranslation } from "react-i18next";

const TagsBox = () => {
  const { t, i18n } = useTranslation("analytics");
  const isFA = (i18n.language || "fa").startsWith("fa");

  const cookies = new Cookies();
  const projectId = cookies.get("projectId");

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

  // رنگ‌های چرخشی برای تگ‌های نامحدود
  const palette = ["#11b36d", "#ffc727", "#ef7414", "#00aced", "#dd4b39", "#000000", "#8b5cf6", "#06b6d4", "#f97316", "#22c55e"];

  // UI: بازه زمانی
  const [isTextVisible] = useState(true);
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState(t("ranges.last30"));
  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null); // "YYYY-MM-DD"
  const [toDate, setToDate] = useState(null);
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  // Data
  const [data, setData] = useState([]);   // ← داده‌ی چارت
  const [tagPills, setTagPills] = useState([]); // ← لیست تگ‌ها برای pills

  const toggleTimeDropdown = () => setIsTimeDropdownOpen(v => !v);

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
    try {
      const res = await axiosReq(`analysis/tags-count/${projectId}`, "post", {
        start_date: (filters.started_at || "") + " 00:00:00.000",
        finish_date: (filters.finished_at || "") + " 23:59:59.000",
      });

      if (res?.status === 200 || res?.status === 204) {
        // ساخت دیتای چارت با رنگ‌های پایدار
        const prot = (res?.data || []).map((item, idx) => ({
          name: item?.tag || "-",
          displayName: item?.tag || "-", // برای نمایش در shape
          value: item?.count || 0,
          fill: palette[idx % palette.length]
        }));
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

        // ساخت pills
        const pills = (res?.data || []).map((x) => x?.tag).filter(Boolean);
        setTagPills(pills);
      }
    } catch (e) {
      console.error("Error fetching tags-count:", e);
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

  useEffect(() => {
    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  // --- Helpers: تاریخ ---
  const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const endOfDay = (d) => { const x = new Date(d); x.setHours(23, 59, 59, 999); return x; };
  const formatDateForAPI = (date) => date.toISOString().slice(0, 10);

  const applyRangeToFilter = (start, end) => {
    const s = startOfDay(start);
    const e = endOfDay(end);
    setFilters(prev => ({
      ...prev,
      started_at: formatDateForAPI(s),
      finished_at: formatDateForAPI(e),
    }));
  };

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

  const applyCustomRange = () => {
    if (!fromDate || !toDate) return;
    let s = fromDate, e = toDate;
    if (s > e) [s, e] = [e, s];
    setSelectedTimeRange(`${s}  -  ${e}`);
    // از آنجا که DatePicker خروجی شمسی/میلادی را استرینگ می‌دهد، مستقیم ست نمی‌کنیم
    // اینجا از استرینگ‌ها استفاده نمی‌کنیم چون applyRangeToFilter انتظار Date داشت؛
    // برای سادگی: مستقیماً روی فیلترها می‌نویسیم:
    setFilters(prev => ({ ...prev, started_at: s, finished_at: e }));

    setIsTimeDropdownOpen(false);
    setIsCustomOpen(false);
    setShowFromPicker(false);
    setShowToPicker(false);
  };

  const cancelCustomRange = () => {
    setIsCustomOpen(false);
    setShowFromPicker(false);
    setShowToPicker(false);
  };

  const clearFilters = () => {
    setSelectedTimeRange(t("ranges.last7"));
    setFromDate(null);
    setToDate(null);
    setIsCustomOpen(false);
    setIsTimeDropdownOpen(false);
    setFilters(prev => ({ ...prev, started_at: "", finished_at: "" }));
  };

  // رندر فعال (داخل کامپوننت تا به t/isFA دسترسی داشته باشد)
  const renderActiveShape = (props) => {
    const RADIAN = Math.PI / 180;
    const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? 'start' : 'end';

    const unit = t("chart2.mentionsUnit");
    const percentText = t("chart2.percent", { val: (percent * 100).toFixed(2) });
    const label = payload.displayName || payload.name;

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
          width={100 - (cos >= 0 ? 10 : 0)}
          height="50"
          fill="#f9f9f9"
          stroke="#ccc"
          rx="5"
          ry="5"
        />
        <text
          x={ex + (cos >= 0 ? 1 : 0.5) * 72}
          y={ey - (cos >= 0 ? 0 : -25)}
          textAnchor={textAnchor}
          fill="#000"
          style={{ fontSize: '14px', fontFamily: isFA ? 'IRANYekanBold' : 'Times New Roman' }}
        >
          {` ${value} ${unit} `}
        </text>
        <text
          x={ex + (cos >= 0 ? 1 : -0.5) * 42}
          y={ey - (cos >= 0 ? 0 : -25)}
          dy={18}
          textAnchor={textAnchor}
          fill="#000"
          style={{ fontSize: '10px', fontFamily: isFA ? 'IRANYekanBold' : 'Times New Roman' }}
        >
          {percentText}
        </text>
      </g>
    );
  };

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px] flex-wrap">
        <div className="flex items-center">
          <TagsIcon fill="#c1c1c1" />
          <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"}`}>
            {t("title4")}
          </span>
        </div>

        <DateRangePicker filters={filters} setFilters={setFilters} />
      </div>

      {/* Tag pills */}
      <div className="flex flex-wrap mt-[20px] px-[5px]">
        {tagPills.map((tag, i) => (
          <div key={`${tag}-${i}`} className="flex ml-2 items-center justify-center py-1 px-2 mb-2 min-w-[70px] bg-lightYellow h-[30px] rounded-full mx-[5px]">
            <span className="text-mainColor font-IRANYekanMedium text-[12px] text-center">{tag}</span>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ height: '350px', width: '100%', fontFamily: isFA ? 'IRANYekan' : 'Times New Roman' }}>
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

export default TagsBox;
