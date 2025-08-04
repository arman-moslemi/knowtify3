import { EmotionIcon } from "../../../assets/icon";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState } from "react";
import {FaCaretDown} from "react-icons/fa";
const Emotions = () => {
    const [isTimeDropdownOpen,
        setIsTimeDropdownOpen] = useState(false); 
    const [selectedTimeRange,
        setSelectedTimeRange] = useState("7 روز گذشته"); 
    const handleTimeRangeSelect = (timeRange) => {
        setSelectedTimeRange(timeRange);
        setIsTimeDropdownOpen(false); 
    };
    const toggleTimeDropdown = () => {
        setIsTimeDropdownOpen(!isTimeDropdownOpen);
    };
    const data = [
        {
          name: '29 آذر',
          مثبت: 60,
          منفی: 280,
          خنثی: 40,
          amt: 2400,
        },
        {
          name: '30 آذر',
          مثبت: 70,
          منفی: 20,
          خنثی: 50,
          amt: 2210,
        },
        {
          name: '1 دی',
          مثبت: 236,
          منفی: 127,
          خنثی: 67,
          amt: 2290,
        },
        {
          name: '2 دی',
          مثبت: 160,
          منفی: 20,
          خنثی: 100,
          amt: 2000,
        },
        {
          name: '3 دی',
          مثبت: 20,
          منفی: 70,
          خنثی: 30,
        },
        {
          name: '4 دی',
          مثبت: 126,
          منفی: 70,
          خنثی: 50,
          amt: 2500,
        },
        {
          name: '5 دی',
          مثبت: 290,
          منفی: 120,
          خنثی: 80,
          amt: 2100,
        },
      ];

    return (
        <>
        <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
            <div className="flex items-center">
                <EmotionIcon fill="#c1c1c1"/>
                <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                    احساسات
                </span>
            </div>
            <div className="flex items-center">
            <span className="font-IRANYekanBold xs:hidden text-[15px] text-black mr-2">
                    انتخاب بازه زمانی
                </span>
                <div className="relative mr-2">
                    <div
                        className="border border-midGray rounded-[5px] w-[125px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
                        onClick={toggleTimeDropdown}>
                        <span className="text-midGray text-[12px]">{selectedTimeRange}</span>
                        <FaCaretDown fill="#c1c1c1"/>
                    </div>

                    {isTimeDropdownOpen && (
                        <div
                            className="absolute left-0 mt-0 w-[125px] bg-white  rounded-md shadow-dropbox-shadow z-10">
                            <ul>
                                <li
                                    onClick={() => handleTimeRangeSelect("امروز")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    امروز
                                </li>
                                <li
                                    onClick={() => handleTimeRangeSelect("روز گذشته")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    روز گذشته
                                </li>
                                <li
                                    onClick={() => handleTimeRangeSelect("7 روز گذشته")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    7 روز گذشته
                                </li>
                                <li
                                    onClick={() => handleTimeRangeSelect("30 روز گذشته")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    30 روز گذشته
                                </li>
                                <li
                                    onClick={() => handleTimeRangeSelect("سال گذشته")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    سال گذشته
                                </li>
                                <li
                                    onClick={() => handleTimeRangeSelect("بازه دلخواه")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    بازه دلخواه
                                </li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
        <div className="p-[10px] xs:p-0 my-[30px]" style={{ width: "100%", height: "300px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis tickMargin={40} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="مثبت" stroke="#11b36d" activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="منفی" stroke="#f42332" />
              <Line type="monotone" dataKey="خنثی" stroke="#c1c1c1" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        </>
    );
};

export default Emotions;
