import { JenderIcon } from "../../../assets/icon";

import { FaCaretDown } from "react-icons/fa";
import React, { useState } from 'react';
import { PieChart, Pie, Sector, ResponsiveContainer } from 'recharts';

const data = [
  { name: '0-10 سال', value: 5, fill: '#11b36d' },
  { name: '10-20 سال', value: 150, fill: '#ef7414' },
  { name: '20-30 سال', value: 300, fill: '#ffc727' },
  { name: '30-40 سال', value: 400, fill: '#794387' },
  { name: '40-50 سال', value: 320, fill: '#f42332' },
  { name: '50+ سال', value: 75, fill: '#1d93d2' },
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
      <text x={ex + (cos >= 0 ? 1 : -0.5) * 52} y={ey - (cos >= 0 ? 0 : -25)} textAnchor={textAnchor} fill="#000" style={{ fontSize: '14px', fontFamily: 'IRANYekanBold' }}>{` ${(percent * 100).toFixed(2)} % `}</text>
      <text x={ex + (cos >= 0 ? 1 : -0.5) * 42} y={ey - (cos >= 0 ? 0 : -25)} dy={18} textAnchor={textAnchor} fill="#c1c1c1" style={{ fontFamily: 'IRANYekanBold', fontSize: '10px' }}>
        {` ${value} نفر `}
      </text>
    </g>
  );
};
const AgeBox = () => {
  const [activeIndex, setActiveIndex] = useState(2);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };
  const colors = ['#FFb921', '#00FF00', '#0000FF', '#FFFF00'];


  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState("7 روز گذشته");

  const handleTimeRangeSelect = (timeRange) => {
    setSelectedTimeRange(timeRange);
    setIsTimeDropdownOpen(false);
  };

  const toggleTimeDropdown = () => {
    setIsTimeDropdownOpen(!isTimeDropdownOpen);
  };

  return (
    <>
      <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
        <div className="flex items-center">
          <JenderIcon fill="#c1c1c1" />
          <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
            سن
          </span>
        </div>
        <div className="flex items-center">
          <span className="font-IRANYekanBold xs:hidden text-[15px] text-black mr-2">
            انتخاب بازه زمانی
          </span>
          <div className="relative mr-2">
            <div
              className="border border-midGray rounded-[5px] w-[125px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
              onClick={toggleTimeDropdown}
            >
              <span className="text-midGray text-[12px]">{selectedTimeRange}</span>
              <FaCaretDown fill="#c1c1c1" />
            </div>

            {isTimeDropdownOpen && (
              <div className="absolute left-0 mt-0 w-[125px] bg-white rounded-md shadow-dropbox-shadow z-10">
                <ul>
                  <li
                    onClick={() => handleTimeRangeSelect("امروز")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    امروز
                  </li>
                  <li
                    onClick={() => handleTimeRangeSelect("روز گذشته")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    روز گذشته
                  </li>
                  <li
                    onClick={() => handleTimeRangeSelect("7 روز گذشته")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    7 روز گذشته
                  </li>
                  <li
                    onClick={() => handleTimeRangeSelect("30 روز گذشته")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    30 روز گذشته
                  </li>
                  {/* <li
                    onClick={() => handleTimeRangeSelect("سال گذشته")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    سال گذشته
                  </li> */}
                  <li
                    onClick={() => handleTimeRangeSelect("بازه دلخواه")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    بازه دلخواه
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 mt-[20px] px-[10px]">

        <div className="col-span-1 flex items-center my-1">
          <div className="w-[13px] h-[13px] bg-[#11b36d] rounded-full ml-1">

          </div>
          <span className="font-IRANYekanBold text-[#11b36d]">0-10 سال</span>
        </div>
        <div className="col-span-1 flex items-center my-1">
          <div className="w-[13px] h-[13px] bg-[#ef7414] rounded-full ml-1">

          </div>
          <span className="font-IRANYekanBold text-[#ef7414]">10-20 سال</span>
        </div>
        <div className="col-span-1 flex items-center my-1">
          <div className="w-[13px] h-[13px] bg-[#ffc727] rounded-full ml-1">

          </div>
          <span className="font-IRANYekanBold text-[#ffc727]">20-30 سال</span>
        </div>
        <div className="col-span-1 flex items-center my-1">
          <div className="w-[13px] h-[13px] bg-[#794387] rounded-full ml-1">

          </div>
          <span className="font-IRANYekanBold text-[#794387]">30-40 سال</span>
        </div>
        <div className="col-span-1 flex items-center my-1">
          <div className="w-[13px] h-[13px] bg-[#f42332] rounded-full ml-1">

          </div>
          <span className="font-IRANYekanBold text-[#f42332]">40-50 سال</span>
        </div>
        <div className="col-span-1 flex items-center my-1">
          <div className="w-[13px] h-[13px] bg-[#1d93d2] rounded-full ml-1">

          </div>
          <span className="font-IRANYekanBold text-[#1d93d2]">50 سال به بالا</span>
        </div>
      </div>
      <div style={{ height: '350px', width: '100%', fontFamily: 'IRANYekanBold', marginTop: '-9%' }}>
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

export default AgeBox;
