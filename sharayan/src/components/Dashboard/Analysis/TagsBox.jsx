import { TagsIcon, TimeIcon } from "../../../assets/icon";
import Cookies from "universal-cookie";
import { FaCaretDown } from "react-icons/fa";
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Sector, ResponsiveContainer } from 'recharts';
import { axiosReq } from "../../../commons/axiosReq";
import DatePicker from "react-multi-date-picker"

const data = [
  { name: 'سیاسی', value: 736, fill: '#11b36d' },
  { name: 'اقتصادی', value: 912, fill: '#ffc727' },
  { name: 'فیلترینگ', value: 438, fill: '#ef7414' },

];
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


  return (
    <g>
      <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill} style={{ fontSize: '14px', fontWeight: 'bold' }}>
        {payload.name}
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 6}
        outerRadius={outerRadius + 10}
        fill={fill}
      />
      <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" />
      <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
      <rect
        x={ex - (cos >= 0 ? 0 : 60)} // موقعیت x مستطیل
        // y={ey - 10} // موقعیت y مستطیل
        y={ey - (cos >= 0 ? 20 : -5)}
        width={90 - (cos >= 0 ? 10 : 0)} // عرض مستطیل
        height="50" // ارتفاع مستطیل
        fill="#f9f9f9" // رنگ پس‌زمینه
        stroke="#ccc" // رنگ حاشیه
        rx="5" // گوشه‌های گرد
        ry="5"
        style={{ boxShadow: '0 2px 5px rgba(0,0,0,0.2)', zIndex: '1000', backgroundColor: '#fff' }}
      />
      <text x={ex + (cos >= 0 ? 1 : -0.5) * 72} y={ey - (cos >= 0 ? 0 : -25)} textAnchor={textAnchor} fill="#000" style={{ fontSize: '14px', fontFamily: 'IRANYekanBold' }}>{` ${value} منشن `}</text>
      <text x={ex + (cos >= 0 ? 1 : -0.5) * 42} y={ey - (cos >= 0 ? 0 : -25)} dy={18} textAnchor={textAnchor} fill="#000" style={{ fontFamily: 'IRANYekanBold', fontSize: '10px' }}>
        {` ${(percent * 100).toFixed(2)} % `}
      </text>
    </g>
  );
};
const TagsBox = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };
  const colors = ['#FFb921', '#00FF00', '#0000FF', '#FFFF00'];

  const tags = ["سیاسی", "اقتصادی", "فیلترینگ"];




  const toggleTimeDropdown = () => {
    setIsTimeDropdownOpen(!isTimeDropdownOpen);
  };
  const [isTextVisible, setIsTextVisible] = useState(true);
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState("30 روز گذشته");
  const [isLocationDropDown, setIsLocationDropDown] = useState(false);
  const cookies = new Cookies();
  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null); // Date | null
  const [toDate, setToDate] = useState(null);     // Date | null
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [data, setData] = useState("");
  const [data2, setData2] = useState([]);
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
      const response = await axiosReq(`analysis/tags-count/${projectId}`, "post",
        {
          start_date: filters.started_at + " " + "00:00:00.000",
          finish_date: filters.finished_at + " " + "23:59:59.000",
        }
      );
      console.log("Response from API6:");
      console.log(response);

      if (response?.status === 200 || response?.status === 204) {
        var prot = []
        var tags = []

        response?.data?.map((item, index) => {
          console.log(88)

          prot.push({
            name: item?.tag,
            value: item?.count,
            fill: item?.tag === "سیاسی" ? '#11b36d' : item?.tag === "اقتصادی" ? '#ffc727' : item?.tag === "فیلترینگ" ? '#ef7414' : colors[index % colors.length],

          })
        })
        setData(prot);

        response?.data?.map((item, index) => {
          console.log(88)

          tags.push(
            item?.tag,
          )
        })
        setData2(tags);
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
  const getPredefinedRange = (label) => {
    const now = new Date();
    switch (label) {
      case "امروز": {
        return { start: startOfDay(now), end: endOfDay(now) };
      }
      case "روز گذشته": {
        const y = new Date(now);
        y.setDate(y.getDate() - 1);
        return { start: startOfDay(y), end: endOfDay(y) };
      }
      case "7 روز گذشته": {
        // شامل امروز: ۷ روز کامل تا پایان امروز
        const s = new Date(now);
        s.setDate(s.getDate() - 6);
        return { start: startOfDay(s), end: endOfDay(now) };
      }
      case "30 روز گذشته": {
        const s = new Date(now);
        s.setDate(s.getDate() - 29);
        return { start: startOfDay(s), end: endOfDay(now) };
      }
      // case "سال گذشته": {
      //   const s = new Date(now);
      //   s.setFullYear(s.getFullYear() - 1);
      //   return { start: startOfDay(s), end: endOfDay(now) };
      // }
      default:
        return null;
    }
  };

  // انتخاب بازه آماده/دلخواه
  const handleTimeRangeSelect = (label) => {
    if (label !== "بازه دلخواه") {
      setSelectedTimeRange(label);
      setIsCustomOpen(false);
      setShowFromPicker(false);
      setShowToPicker(false);
      setIsTimeDropdownOpen(false);

      const range = getPredefinedRange(label);
      if (range) {
        applyRangeToFilter(range.start, range.end);
      }
      return;
    }

    // بازه دلخواه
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
          <TagsIcon fill="#c1c1c1" />
          <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
            تگ‌ها
          </span>
        </div>
        <div className={`flex items-center b1115:justify-start b1115:ml-8 ${isTextVisible ? "justify-between" : "justify-center"}  `}>
          <div className="flex items-center b1115:ml-4 ml-2">
            <TimeIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
            {isTextVisible && (
              <span className="font-IRANYekanBold text-base text-black mr-2">
                انتخاب بازه زمانی
              </span>
            )}
          </div>

          {isTextVisible && (
            <div className="relative">
              {/* دکمه انتخاب بازه */}
              <div
                className="border border-midGray rounded-[5px] min-w-[145px] w-auto h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer bg-white"
                onClick={toggleTimeDropdown}
              >
                <span className="text-midGray ">{selectedTimeRange}</span>
                <FaCaretDown fill="#c1c1c1" />
              </div>

              {/* لیست بازه‌ها */}
              {isTimeDropdownOpen && (
                <div className="absolute left-0 mt-0 w-[220px] bg-white rounded-md shadow-dropbox-shadow z-50">
                  <ul className="max-h-[240px] overflow-auto">
                    <li onClick={() => handleTimeRangeSelect("امروز")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">امروز</li>
                    <li onClick={() => handleTimeRangeSelect("روز گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">روز گذشته</li>
                    <li onClick={() => handleTimeRangeSelect("7 روز گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">7 روز گذشته</li>
                    <li onClick={() => handleTimeRangeSelect("30 روز گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">30 روز گذشته</li>
                    {/* <li onClick={() => handleTimeRangeSelect("سال گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">سال گذشته</li> */}

                    {/* گزینه‌ی بازه دلخواه */}
                    <li
                      onClick={() => handleTimeRangeSelect("بازه دلخواه")}
                      className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium ${isCustomOpen ? "bg-gray-50" : ""}`}
                    >
                      بازه دلخواه
                    </li>
                  </ul>

                  {/* ساب‌منو: باکس سفید سمت راست دراپ‌دان */}
                  {isCustomOpen && (
                    <div className="absolute top-0 left-[calc(100%+8px)] w-[360px] bg-white rounded-md shadow-xl z-50 p-4">
                      {/* فلش کوچیک */}
                      <div className="absolute top-3 -left-2 w-0 h-0 border-y-[8px] border-y-transparent border-r-[8px] border-r-white drop-shadow" />

                      <div className="font-IRANYekanBold text-gray-500 mb-2">انتخاب بازه دلخواه</div>

                      <div className="flex items-center gap-3">
                        {/* از تاریخ */}
                        <div className="flex-1">
                          <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">از تاریخ</label>
                          {/* <DatePicker
                            show={showFromPicker}
                            position="center"
                            direction="rtl"
                            locale="fa"
                            defaultValue={fromDate || undefined}
                            inputClass="w-full h-[38px] border border-gray-300 font-IRANYekanMedium rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]"
                            inputAttributes={{ placeholder: "از تاریخ" }}
                            onChange={(e) => {
                              const d = new Date(e.value);
                              setFromDate(d);
                              setShowFromPicker(false);
                              setShowToPicker(true);
                            }}
                          /> */}
                          <DatePicker
                            show={showFromPicker}
                            onChange={(dateObject) => {
                              if (!dateObject) return;
                              const formatted = dateObject.format("YYYY-MM-DD");
                              setFromDate(formatted); // ← اینو مستقیم برای API بفرست
                              setShowFromPicker(false);
                              setShowToPicker(true);
                            }}

                            inputAttributes={{ placeholder: "از تاریخ" }}
                            inputClass="w-full h-[38px] border border-gray-300 font-IRANYekanMedium rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]"
                          />
                        </div>

                        {/* تا تاریخ */}
                        <div className="flex-1">
                          <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">تا تاریخ</label>
                          {/* <DatePicker
                            show={showToPicker}
                            position="center"
                            direction="rtl"
                            locale="fa"
                            defaultValue={toDate || undefined}
                            inputClass="w-full h-[38px] border font-IRANYekanMedium border-gray-300 rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]"
                            inputAttributes={{ placeholder: "تا تاریخ" }}
                            onChange={(e) => {
                              const d = new Date(e.value);
                              setToDate(d);
                              setShowToPicker(false);
                            }}
                          /> */}
                          <DatePicker
                            onChange={(dateObject) => {
                              if (!dateObject) return;
                              const formatted = dateObject.format("YYYY-MM-DD");
                              setToDate(formatted);
                              setShowToPicker(false);
                            }}

                            inputAttributes={{ placeholder: "تا تاریخ" }}
                            inputClass="w-full h-[38px] border border-gray-300 font-IRANYekanMedium rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]"

                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 mt-4">
                        <button
                          onClick={applyCustomRange}
                          disabled={!fromDate || !toDate}
                          className="px-3 py-1.5 rounded-md text-sm bg-mainColor font-IRANYekanBold hover:bg-bronzs text-white disabled:opacity-50"
                        >
                          اعمال بازه
                        </button>
                        <button
                          onClick={cancelCustomRange}
                          className="px-3 py-1.5 rounded-md text-sm bg-gray-200 font-IRANYekanBold text-gray-700"
                        >
                          انصراف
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

      <div className="flex flex-wrap mt-[20px] px-[5px]">
        {data2.map((tag, index) => (
          <div
            key={index}
            className="flex ml-2 items-center justify-center py-1 px-2 mb-2 min-w-[70px] bg-lightYellow h-[30px] rounded-full mx-[5px]"
          >
            <span className="text-mainColor font-IRANYekanMedium text-[12px] text-center">
              {tag}
            </span>
          </div>
        ))}
      </div>
      <div style={{ height: '350px', width: '100%', fontFamily: 'IRANYekan' }}>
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
