import { LocationIcon } from "../../../assets/icon";
import Flag1 from "../../../assets/img/Flags/flag1.png";
import Flag2 from "../../../assets/img/Flags/flag2.png";
import Flag3 from "../../../assets/img/Flags/flag3.png";
import Flag4 from "../../../assets/img/Flags/flag4.png";
import Flag5 from "../../../assets/img/Flags/flag5.png";
import { FaCaretDown ,FaEye} from "react-icons/fa";
import React, { useState } from 'react';
import {ButtonMain} from "../../../components";

const Countries = ({props}) => {
  
    const [tableData] = useState([
        { listNumber: "1", countryName: "ایران", flag: Flag5, mentions:"1256", positive:"123", negative:"456", neutral:"6325", writer:"698", source: <div className="bg-mainLight w-[40px] h-[40px] mx-auto flex hover:cursor-pointer rounded-full  items-center justify-center"><FaEye fill="#ffc727" fontSize={20}/></div> },
        { listNumber: "2", countryName: "کانادا", flag: Flag1, mentions:"695", positive:"45", negative:"369", neutral:"784", writer:"9654", source: <div className="bg-mainLight w-[40px] h-[40px] mx-auto flex hover:cursor-pointer rounded-full  items-center justify-center"><FaEye fill="#ffc727" fontSize={20}/></div> },
        { listNumber: "3", countryName: "آمریکا", flag: Flag2, mentions:"723", positive:"865", negative:"4156", neutral:"96", writer:"78", source: <div className="bg-mainLight w-[40px] h-[40px] mx-auto flex hover:cursor-pointer rounded-full  items-center justify-center"><FaEye fill="#ffc727" fontSize={20}/></div> },
        { listNumber: "4", countryName: "چین", flag: Flag4, mentions:"456", positive:"123", negative:"879", neutral:"352", writer:"12", source: <div className="bg-mainLight w-[40px] h-[40px] mx-auto flex hover:cursor-pointer rounded-full  items-center justify-center"><FaEye fill="#ffc727" fontSize={20}/></div> },
        { listNumber: "5", countryName: "بحرین", flag: Flag3, mentions:"723", positive:"865", negative:"4156", neutral:"96", writer:"78", source: <div className="bg-mainLight w-[40px] h-[40px] mx-auto flex hover:cursor-pointer rounded-full  items-center justify-center"><FaEye fill="#ffc727" fontSize={20}/></div> },
        { listNumber: "6", countryName: "فرانسه", flag: Flag1, mentions:"200", positive:"56", negative:"123", neutral:"785", writer:"12", source: <div className="bg-mainLight w-[40px] h-[40px] mx-auto flex hover:cursor-pointer rounded-full  items-center justify-center"><FaEye fill="#ffc727" fontSize={20}/></div> },
        { listNumber: "7", countryName: "آلمان", flag: Flag2, mentions:"300", positive:"120", negative:"60", neutral:"100", writer:"15", source: <div className="bg-mainLight w-[40px] h-[40px] mx-auto flex hover:cursor-pointer rounded-full  items-center justify-center"><FaEye fill="#ffc727" fontSize={20}/></div> },
        { listNumber: "8", countryName: "ایتالیا", flag: Flag3, mentions:"500", positive:"210", negative:"180", neutral:"110", writer:"25", source: <div className="bg-mainLight w-[40px] h-[40px] mx-auto flex hover:cursor-pointer rounded-full  items-center justify-center"><FaEye fill="#ffc727" fontSize={20}/></div> },
        { listNumber: "9", countryName: "ژاپن", flag: Flag4, mentions:"250", positive:"130", negative:"80", neutral:"40", writer:"20", source: <div className="bg-mainLight w-[40px] h-[40px] mx-auto flex hover:cursor-pointer rounded-full  items-center justify-center"><FaEye fill="#ffc727" fontSize={20}/></div> },
        { listNumber: "10", countryName: "بریتانیا", flag: Flag5, mentions:"400", positive:"200", negative:"100", neutral:"100", writer:"30", source: <div className="bg-mainLight w-[40px] h-[40px] mx-auto flex hover:cursor-pointer rounded-full  items-center justify-center"><FaEye fill="#ffc727" fontSize={20}/></div> },
        
    ]);

    const [visibleRows, setVisibleRows] = useState(5); // تعداد اولیه ردیف‌های قابل مشاهده
    const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
    const [selectedTimeRange, setSelectedTimeRange] = useState("7 روز گذشته");

    const handleTimeRangeSelect = (timeRange) => {
        setSelectedTimeRange(timeRange);
        setIsTimeDropdownOpen(false);
    };

    const toggleTimeDropdown = () => {
        setIsTimeDropdownOpen(!isTimeDropdownOpen);
    };

    const loadMoreRows = () => {
        setVisibleRows(prev => prev + 5); // اضافه کردن 5 ردیف بیشتر
    };

    return (
        <>
            <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
                <div className="flex items-center">
                    <LocationIcon fill="#c1c1c1" />
                    <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                        کشورها
                    </span>
                </div>
                <div className="flex items-center">
                    <span className="font-IRANYekanBold text-[15px] text-black mr-2">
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
                                    <li onClick={() => handleTimeRangeSelect("امروز")} className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">امروز</li>
                                    <li onClick={() => handleTimeRangeSelect("روز گذشته")} className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">روز گذشته</li>
                                    <li onClick={() => handleTimeRangeSelect("7 روز گذشته")} className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">7 روز گذشته</li>
                                    <li onClick={() => handleTimeRangeSelect("30 روز گذشته")} className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">30 روز گذشته</li>
                                    <li onClick={() => handleTimeRangeSelect("سال گذشته")} className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">سال گذشته</li>
                                    <li onClick={() => handleTimeRangeSelect("بازه دلخواه")} className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">بازه دلخواه</li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="overflow-x-auto w-[96%] mx-auto my-[20px] rounded-lg border border-[#f1f1f3]">
                <table className="table-auto w-full border-collapse">
                    <thead>
                        <tr>
                            <th className="w-1/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">ردیف</th>
                            <th className="w-2/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">نام کشور</th>
                            <th className="w-3/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">تعداد منشن‌ها</th>
                            <th className="w-3/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">احساسات</th>
                            <th className="w-2/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">تعداد نویسنده</th>
                            <th className="w-1/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">منابع</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tableData.slice(0, visibleRows).map((row, index) => (
                            <tr key={index} className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} last:border-b-0 border-b border-dashed border-[#f1f1f3]`}>
                                <td className=" px-4 py-[20px] text-right text-sm font-IRANYekanMedium">{row.listNumber}</td>
                                <td className=" px-4 py-[20px] text-right flex items-center text-base font-IRANYekanMedium">
                                    <img src={row.flag} className="w-[25px] h-[25px] rounded-full ml-3"/>
                                    <span>{row.countryName}</span>
                                </td>
                                <td className=" px-4 py-[20px] text-center text-base font-IRANYekanMedium">{row.mentions}</td>
                                <td className=" px-4 py-[20px] gap-2 grid grid-cols-3 text-center text-base font-IRANYekanMedium">
                                    <div className="col-span-1"><span className="text-[#6eab61]">{row.positive}</span></div>
                                    <div className="col-span-1"><span className="text-[#929292]">{row.neutral}</span></div>
                                    <div className="col-span-1"><span className="text-[#ff0012]">{row.negative}</span></div>
                                </td>
                                <td className=" px-4 py-[20px] text-center text-base font-IRANYekanMedium">{row.writer} نفر</td>
                                <td className=" px-4 py-[20px] text-center text-base font-IRANYekanMedium">{row.source}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="w-[140px] h-[40px] mx-auto block mb-5">
                <ButtonMain text="14" btFunction={loadMoreRows}>
                    <p className="text-[16px]">مشاهده بیشتر</p>
                </ButtonMain>
            </div>
        </>
    );
};

export default Countries;
