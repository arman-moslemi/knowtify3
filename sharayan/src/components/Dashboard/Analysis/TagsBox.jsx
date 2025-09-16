import { TagsIcon, TimeIcon } from "../../../assets/icon";
import Cookies from "universal-cookie";
import { FaCaretDown } from "react-icons/fa";
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Sector, ResponsiveContainer } from 'recharts';
import { axiosReq } from "../../../commons/axiosReq";
import DatePicker from "react-multi-date-picker";
import { useTranslation } from "react-i18next";

const TagsBox = () => {
  const { t, i18n } = useTranslation("analytics");
  const isFA = (i18n.language || "fa").startsWith("fa");

  const cookies = new Cookies();
  const projectId = cookies.get("projectId");

  const [activeIndex, setActiveIndex] = useState(0);
  const onPieEnter = (_, index) => setActiveIndex(index);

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
  const startOfDay = (d) => { const x = new Date(d); x.setHours(0,0,0,0); return x; };
  const endOfDay   = (d) => { const x = new Date(d); x.setHours(23,59,59,999); return x; };
  const formatDateForAPI = (date) => date.toISOString().slice(0,10);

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
      case "today":     return { start: startOfDay(now), end: endOfDay(now) };
      case "yesterday": { const y = new Date(now); y.setDate(y.getDate()-1); return { start: startOfDay(y), end: endOfDay(y) }; }
      case "last7":     { const s = new Date(now); s.setDate(s.getDate()-6); return { start: startOfDay(s), end: endOfDay(now) }; }
      case "last30":    { const s = new Date(now); s.setDate(s.getDate()-29); return { start: startOfDay(s), end: endOfDay(now) }; }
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
          x={ex + (cos >= 0 ? 1 : -0.5) * 72}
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
      <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
        <div className="flex items-center">
          <TagsIcon fill="#c1c1c1" />
          <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"}`}>
            {t("title4")}
          </span>
        </div>

        <div className={`flex items-center b1115:justify-start ${isFA ? "b1115:ml-8" : "b1115:mr-8"} ${isTextVisible ? "justify-between" : "justify-center"}  `}>
          <div className={`flex items-center ${isFA ? "b1115:ml-4 ml-2" : "b1115:mr-4 mr-2"}`}>
            <TimeIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
            {isTextVisible && (
              <span className={`font-IRANYekanBold text-base text-black ${isFA ? "mr-2" : "ml-2"}`}>
                {t("pick.label")}
              </span>
            )}
          </div>

          {isTextVisible && (
            <div className="relative">
              {/* Trigger */}
              <div
                className={`border border-midGray rounded-[5px] min-w-[145px] w-auto h-[35px] ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} text-midGray px-[10px] flex items-center justify-between cursor-pointer bg-white`}
                onClick={toggleTimeDropdown}
              >
                <span className={`${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} text-midGray`}>{selectedTimeRange}</span>
                <FaCaretDown fill="#c1c1c1" />
              </div>

              {/* Dropdown */}
              {isTimeDropdownOpen && (
                <div className="absolute left-0 mt-0 w-[220px] bg-white rounded-md shadow-dropbox-shadow z-50">
                  <ul className="max-h-[240px] overflow-auto">
                    <li onClick={() => handleTimeRangeSelect("today")}     className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.today")}</li>
                    <li onClick={() => handleTimeRangeSelect("yesterday")} className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.yesterday")}</li>
                    <li onClick={() => handleTimeRangeSelect("last7")}     className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.last7")}</li>
                    <li onClick={() => handleTimeRangeSelect("last30")}    className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.last30")}</li>
                    <li onClick={() => handleTimeRangeSelect("custom")}    className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} ${isCustomOpen ? "bg-gray-50" : ""}`}>{t("ranges.custom")}</li>
                  </ul>

                  {/* Custom Range Pane */}
                  {isCustomOpen && (
                    <div className="absolute top-0 left-[calc(100%+8px)] w-[360px] bg-white rounded-md shadow-xl z-50 p-4">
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
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default TagsBox;
