import { JenderIcon } from "../../../assets/icon";

import { FaCaretDown } from "react-icons/fa";
import React, { useState } from 'react';
import { PieChart, Pie, Sector, ResponsiveContainer } from 'recharts';
import { DatePicker } from "zaman";
const data = [
  { name: 'تلگرام', value: 100,fill: '#00aced' },
  { name: 'اینستاگرام', value: 200,fill: '#dd4b39' },
  { name: 'توئیتر', value: 300,fill: '#000' },
 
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
        style={{ boxShadow: '0 2px 5px rgba(0,0,0,0.2)',zIndex:'1000',backgroundColor:'#fff' }} 
      />
      <text x={ex + (cos >= 0 ? 1 : -0.5) * 52} y={ey - (cos >= 0 ? 0 : -25)} textAnchor={textAnchor} fill="#000" style={{ fontSize: '14px',fontFamily:'IRANYekanBold' }}>{` ${(percent * 100).toFixed(2)} % `}</text>
      <text x={ex + (cos >= 0 ? 1 : -0.5) * 42} y={ey - (cos >= 0 ? 0 : -25)} dy={18} textAnchor={textAnchor} fill="#c1c1c1" style={{ fontFamily:'IRANYekanBold',fontSize: '10px' }}>
        {` ${value} نفر `}
      </text> 
    </g>
  );
};
const SourceBox = () => {
    const [activeIndex, setActiveIndex] = useState(2);

    const onPieEnter = (_, index) => {
      setActiveIndex(index);
    };
    const colors = ['#FFb921', '#00FF00', '#0000FF', '#FFFF00'];


  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState("7 روز گذشته");


const [isCustomOpen, setIsCustomOpen] = useState(false);
const [fromDate, setFromDate] = useState(null); // Date | null
const [toDate, setToDate] = useState(null);     // Date | null
const [showFromPicker, setShowFromPicker] = useState(false);
const [showToPicker, setShowToPicker] = useState(false);
const [isLocationDropDown,setIsLocationDropDown] = useState(false);
const formatFa = (d) => {
  if (!d) return "";
  try { return new Intl.DateTimeFormat("fa-IR",{year:"numeric",month:"2-digit",day:"2-digit"}).format(d); }
  catch { return ""; }
};


const applyCustomRange = () => {
  if (!fromDate || !toDate) return;
  // نمایش بازه انتخابی روی دکمه
  setSelectedTimeRange(`${formatFa(fromDate)} تا ${formatFa(toDate)}`);
  setIsTimeDropdownOpen(false);
  setIsCustomOpen(false);
  setShowFromPicker(false);
  setShowToPicker(false);
  // TODO: اینجا درخواست API با fromDate/toDate رو بفرست
};
  // تابع برای باز و بسته کردن لیست بازه زمانی
  const toggleTimeDropdown = () => {
    setIsTimeDropdownOpen(!isTimeDropdownOpen);
  };

  // تابع برای انتخاب یک بازه زمانی
  const handleTimeRangeSelect = (label) => {
    // برای گزینه‌های آماده (غیرِ بازه دلخواه)
    if (label !== "بازه دلخواه") {
      setSelectedTimeRange(label);
      setIsCustomOpen(false);
      setShowFromPicker(false);
      setShowToPicker(false);
      setIsTimeDropdownOpen(false);
      // TODO: اینجا می‌تونی فیلتر API بر اساس label رو صدا بزنی
      return;
    }
  
    // وقتی بازه دلخواه رو زد: باکس سفارشی + باز شدن دیت‌پیکر «از تاریخ»
    setIsCustomOpen(true);
    setIsTimeDropdownOpen(true);
    setShowFromPicker(true);
  };
const cancelCustomRange = () => {
  setIsCustomOpen(false);
  setShowFromPicker(false);
  setShowToPicker(false);
};
  return (
    <>
      <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
        <div className="flex items-center">
          <JenderIcon fill="#c1c1c1" />
          <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
            منابع
          </span>
        </div>
        <div className="flex items-center">
          <span className="font-IRANYekanBold xs:hidden text-[15px] text-black mr-2">
            انتخاب بازه زمانی
          </span>
          <div className="relative mr-2">
                                        {/* دکمه انتخاب بازه */}
                                        <div
                                          className="border border-midGray rounded-[5px] min-w-[145px] w-auto h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer bg-white"
                                          onClick={() => setIsTimeDropdownOpen(v => !v)}
                                        >
                                          <span className="text-midGray">{selectedTimeRange}</span>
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
                                              <li onClick={() => handleTimeRangeSelect("سال گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">سال گذشته</li>
                                    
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
                                    
                                                {/* فلش کوچیک بین دراپ‌دان و ساب‌منو */}
                                                <div className="absolute top-3 -left-2 w-0 h-0 border-y-[8px] border-y-transparent border-r-[8px] border-r-white drop-shadow" />
                                    
                                                <div className="font-IRANYekanBold text-gray-500 mb-2">انتخاب بازه دلخواه</div>
                                    
                                                <div className="flex items-center gap-3">
                                                  {/* از تاریخ */}
                                                  <div className="flex-1">
                                                    <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">از تاریخ</label>
                                                    <DatePicker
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
                                                    />
                                                  </div>
                                    
                                                  {/* تا تاریخ */}
                                                  <div className="flex-1">
                                                    <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">تا تاریخ</label>
                                                    <DatePicker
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
                                                </div>
                                              </div>
                                            )}
                                          </div>
                                        )}
                                      </div>
        </div>
      </div>

      <div className="grid grid-cols-2 mt-[20px] px-[10px]">
      
         <div className="col-span-1 flex items-center my-1">
          <div className="w-[13px] h-[13px] bg-[#00aced] rounded-full ml-1">

          </div>
          <span className="font-IRANYekanBold text-[#00aced]">تلگرام</span>
         </div>
         <div className="col-span-1 flex items-center my-1">
          <div className="w-[13px] h-[13px] bg-[#dd4b39] rounded-full ml-1">

          </div>
          <span className="font-IRANYekanBold text-[#dd4b39]">اینستاگرام</span>
         </div>
         <div className="col-span-1 flex items-center my-1">
          <div className="w-[13px] h-[13px] bg-[#000] rounded-full ml-1">

          </div>
          <span className="font-IRANYekanBold text-[#000]">توئیتر</span>
         </div>
        
        
      </div>
      <div style={{ height: '350px', width: '100%',fontFamily:'IRANYekan',marginTop:'-8%' }}>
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

export default SourceBox;
