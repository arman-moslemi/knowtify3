import { TagsIcon } from "../../../assets/icon";

import { FaCaretDown } from "react-icons/fa";
import React, { useState } from 'react';
import { PieChart, Pie, Sector, ResponsiveContainer } from 'recharts';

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
          <TagsIcon fill="#c1c1c1" />
          <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
            تگ‌ها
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

      <div className="flex flex-wrap mt-[20px] px-[5px]">
        {tags.map((tag, index) => (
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
