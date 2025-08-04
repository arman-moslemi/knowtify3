import {
    GroupIcon,
    Telegram,
    Instagram,
    YoutubeIcon,
    WebIcon,
    Twitter
} from "../../../assets/icon";
import { Link } from "react-router-dom";
import {FaCaretDown, FaEye} from "react-icons/fa";
import React, {useState} from 'react';
import {ButtonMain} from "../..";

const Writer = ({props}) => {

    const [tableData,
        setTableData] = useState([
        {
            listNumber: "1",
            writerName: "خبرگزاری تسنیم",
            socialIcon: <WebIcon/>,
            gender: "سازمان",
            mention: "91",
            influence: "5.7"
        }, {
            listNumber: "2",
            writerName: "مشرق نیوز",
            socialIcon: <WebIcon/>,
            gender: "سازمان",
            mention: "76",
            influence: "5.1"
        }, {
            listNumber: "3",
            writerName: "حسنا رفیعی",
            socialIcon: <Twitter/>,
            gender: "زن",
            mention: "36",
            influence: "3.6"
        }, {
            listNumber: "4",
            writerName: "milad.Alavi",
            socialIcon: <Instagram/>,
            gender: "مرد",
            mention: "14",
            influence: "2.9"
        }, {
            listNumber: "5",
            writerName: "روزبه قادری",
            socialIcon: <Twitter/>,
            gender: "مرد",
            mention: "5",
            influence: "2.9"
        },
        {
            listNumber: "6",
            writerName: "علی طالبزاده",
            socialIcon: <Telegram/>,
            gender: "مرد",
            mention: "14",
            influence: "8.7"
        }, {
            listNumber: "7",
            writerName: "HomaA",
            socialIcon: <Instagram/>,
            gender: "زن",
            mention: "21",
            influence: "5.3"
        }, {
            listNumber: "8",
            writerName: "A.Alireza",
            socialIcon: <YoutubeIcon/>,
            gender: "مرد",
            mention: "14",
            influence: "6.2"
        }, {
            listNumber: "9",
            writerName: "Yasaman9776",
            socialIcon: <WebIcon/>,
            gender: "زن",
            mention: "2",
            influence: "1.2"
        }, {
            listNumber: "10",
            writerName: "AtaTa",
            socialIcon: <Twitter/>,
            gender: "مرد",
            mention: "1",
            influence: "6.5"
        }
    ]);

    const [isTimeDropdownOpen,
        setIsTimeDropdownOpen] = useState(false);
    const [selectedTimeRange,
        setSelectedTimeRange] = useState("7 روز گذشته");
        const [visibleRows, setVisibleRows] = useState(5); // تعداد اولیه ردیف‌های قابل مشاهده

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
    return ( <> <div
        className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
        <div className="flex items-center">
            <GroupIcon fill="#c1c1c1"/>
            <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                تولیدکنندگان محتوا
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
                        className="absolute left-0 mt-0 w-[125px] bg-white rounded-md shadow-dropbox-shadow z-10">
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
    </div> < div className = "overflow-x-auto w-[96%] mx-auto my-[20px] rounded-lg border border-[#f1f1f3]" > <table className="table-auto w-full min-w-[500px] border-collapse  ">

        <thead className="">
            <tr>
                <th
                    className="w-1/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">ردیف</th>
                <th
                    className="w-4/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">نام نویسنده</th>
                <th
                    className="w-1/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">جنسیت</th>
                <th
                    className="w-3/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">تعداد منشن</th>
                <th
                    className="w-3/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">ضریب نفوذ</th>

            </tr>
        </thead>

        <tbody>
        {tableData.slice(0, visibleRows).map((row, index) => (                <tr
                    key={index}
                    className={`${index % 2 === 0
                    ? "bg-white"
                    : "bg-gray-50"} last:border-b-0 border-b border-dashed border-[#f1f1f3]`}>
                    <td className=" px-4 py-[20px]  text-right text-sm font-IRANYekanMedium">
                        {row.listNumber}
                    </td>
                    <td
                        className=" px-4 py-[20px]  text-right  text-base font-IRANYekanMedium">
                        <Link to={""} className="flex items-center">
                          {/* Link to social media */}
                        <div  className="w-[25px] h-[25px] rounded-full ml-3">{row.socialIcon}</div>
                        <span>{row.writerName}</span>
                        </Link>
                    </td>
                    <td className=" px-4 py-[20px]  text-center text-base font-IRANYekanMedium">
                        {row.gender}
                    </td>
                   
                    <td className=" px-4 py-[20px]  text-center text-base font-IRANYekanMedium">
                        {row.mention}
                        
                    </td>
                    <td className=" px-4 py-[20px]  text-center text-base font-IRANYekanMedium">
                        {row.influence}
                        
                    </td>
                </tr>
            ))}

        </tbody>
    </table> </div>
    <div className="w-[140px] xs:w-[94%] h-[40px] mx-auto block mb-5">
                <ButtonMain text="14" btFunction={loadMoreRows}>
                    <p className="text-[16px]">
                        مشاهده بیشتر
                    </p > </ButtonMain> </div>  
 
    </>);
};

export default Writer;
