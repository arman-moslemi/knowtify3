import { CompareIcon } from "../../assets/icon";
import { useState } from "react";
import { FaCaretDown } from "react-icons/fa";
import { CompareEmotions, CompareMentions, CompareGender, CompareAge, CompareWriter } from "../../components/Dashboard";
import CompareAge2 from "../../components/Dashboard/Compare/CompareAge2";
import CompareEmotions2 from "../../components/Dashboard/Compare/CompareEmotions2";
import CompareMentions2 from "../../components/Dashboard/Compare/CompareMentions2";
import CompareGender2 from "../../components/Dashboard/Compare/CompareGender2";
import CompareWriter2 from "../../components/Dashboard/Compare/CompareWriter2";
import { ButtonMain } from "../../components";
import { useNavigate } from "react-router-dom";
const Compare = ({ props, isSecondaryProject }) => {
    const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
    const [selectedTimeRange, setSelectedTimeRange] = useState("7 روز گذشته");
const navigate = useNavigate();
const handleAddClick = ()=>{
    navigate("/setUpProject")
}
    const handleTimeRangeSelect = (timeRange) => {
        setSelectedTimeRange(timeRange);
        setIsTimeDropdownOpen(false);
    };

    const toggleTimeDropdown = () => {
        setIsTimeDropdownOpen(!isTimeDropdownOpen);
    };

    return (
        <div className="py-[20px] px-[40px] sm:px-[8px]">
            <div className="flex md:flex-col md:items-start justify-between items-center mb-2">
                <div className="flex md:mb-6 items-center">
                    <CompareIcon fill="#2E3F59" width="30px" height="30px" />
                    <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                        مقایسه
                    </span>
                    <span className="font-IRANYekanExtra text-mainColor text-[15px] mr-[10px]">
                        مسعود پزشکیان
                    </span>
                    <span className="font-IRANYekanExtra text-secondColor mx-2">/</span>
                    <span className="font-IRANYekanExtra text-mainColor text-[15px]">
                        سعید جلیلی
                    </span>
                </div>
                <div className="flex items-center">
                    <span className="font-IRANYekanBold text-[15px] text-black mr-2">
                        انتخاب بازه زمانی
                    </span>
                    <div className="relative mr-2">
                        <div
                            className="border border-midGray rounded-[5px] bg-white w-[125px] h-[35px] font-IRANYekanMedium text-[#000] px-[10px] flex items-center justify-between cursor-pointer"
                            onClick={toggleTimeDropdown}
                        >
                            <span className="text-[#2e3f59] text-[12px]">{selectedTimeRange}</span>
                            <FaCaretDown fill="#2e3f59" />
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
                                    <li
                                        onClick={() => handleTimeRangeSelect("سال گذشته")}
                                        className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                                    >
                                        سال گذشته
                                    </li>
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

           
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-5">
                    <div className="col-span-1">
                        <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
                            <div className="border xs:border-0 border-midGray rounded-md">
                                <CompareEmotions />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
                            <div className="border border-midGray xs:border-0 rounded-md">
                                <CompareMentions />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-[20px] my-[10px]">
                            <div className="border border-midGray rounded-md">
                                <CompareGender />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-[20px] my-[10px]">
                            <div className="border border-midGray rounded-md">
                                <CompareAge />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-[20px] my-[10px]">
                            <div className="border border-midGray rounded-md">
                                <CompareWriter />
                            </div>
                        </div>
                    </div>

                     {/* نمایش شرطی برای پروژه ثانویه */}
            {!isSecondaryProject ? (
                <div className="bg-white rounded-xl p-[20px] text-center min-h-[446px] flex flex-col justify-center item-center h-[250px] mt-2">
                    <p className="text-secondColor text-[16px] font-IRANYekanBold mb-4">
                        تاکنون پروژه‌ی دیگری تعریف نکرده‌اید.<br/>با زدن دکمه ی زیر پروژه‌ی دیگر خود را تعریف کرده تا بتوانید مقایسه را انجام دهید.
                    </p>
                    <div className="w-[120px] text-center h-[40px] mx-auto">
                    <ButtonMain btFunction={handleAddClick}>
                        تعریف پروژه
                    </ButtonMain>
                        </div>
                </div>
            ) : (
                    <div className="col-span-1">
                        <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
                            <div className="border border-midGray xs:border-0 rounded-md">
                                <CompareEmotions2 />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
                            <div className="border border-midGray xs:border-0 rounded-md">
                                <CompareMentions2 />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-[20px] my-[10px]">
                            <div className="border border-midGray rounded-md">
                                <CompareGender2 />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-[20px] my-[10px]">
                            <div className="border border-midGray rounded-md">
                                <CompareAge2 />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-[20px] my-[10px]">
                            <div className="border border-midGray rounded-md">
                                <CompareWriter2 />
                            </div>
                        </div>
                    </div>

                    )}
                </div>
          
        </div>
    );
};

export default Compare;
