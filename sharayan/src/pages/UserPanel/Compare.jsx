import {CompareIcon} from "../../assets/icon"
import {useState} from "react";
import {FaCaretDown} from "react-icons/fa";
import {CompareEmotions,CompareMentions,CompareGender,CompareAge,CompareWriter} from "../../components/Dashboard";
import {ButtonMain} from "../../components"
const Compare = ({props}) => {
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
    return (

        <div className="py-[20px] px-[40px]">
            <div className="flex justify-between items-center mb-2">
                <div className="flex items-center">
                    <CompareIcon fill="#2E3F59" width="30px" height="30px"/>
                    <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                        مقایسه
                    </span>
                </div>
                <div className="flex items-center ">
                    <span className="font-IRANYekanBold text-[15px] text-black mr-2">
                        انتخاب بازه زمانی
                    </span>
                    <div className="relative mr-2">
                        <div
                            className="border border-midGray rounded-[5px] bg-white w-[125px] h-[35px] font-IRANYekanMedium text-[#000] px-[10px] flex items-center justify-between cursor-pointer"
                            onClick={toggleTimeDropdown}>
                            <span className="text-[#2e3f59] text-[12px]">{selectedTimeRange}</span>
                            <FaCaretDown fill="#2e3f59"/>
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
            </div>
            <div className="grid grid-cols-2 gap-5">
                <div className="col-span-1 ">
                    <div className="bg-white rounded-xl p-[20px] my-[10px]">
                        <div className="border border-midGray rounded-md">
                            <CompareEmotions/>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-[20px] my-[10px]">
                        <div className="border border-midGray rounded-md">
                            <CompareMentions/>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-[20px] my-[10px]">
                        <div className="border border-midGray rounded-md">
                            <CompareGender/>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-[20px] my-[10px]">
                        <div className="border border-midGray rounded-md">
                            <CompareAge/>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-[20px] my-[10px]">
                        <div className="border border-midGray rounded-md">
                            <CompareWriter/>
                        </div>
                    </div>
                </div>
                <div className="col-span-1 ">
                    <div className="bg-white rounded-xl p-[20px] my-[10px] min-h-[322px] flex flex-col justify-center items-center">
                        <div
                            className="rounded-md flex flex-col justify-center items-center">
                            <span className="font-IRANYekanExtra text-secondColor text-[15px] w-[250px] text-center">
                                برای مقایسه،نیاز است دو پروژه داشته باشیم. پروژه دوم را تعریف کنید :
                            </span>

                            <div className="w-[140px] h-[40px] mx-auto block mt-5">
                <ButtonMain text="14" >
                    <p className="text-[16px]">تعریف پروژه</p>
                </ButtonMain>
            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Compare;