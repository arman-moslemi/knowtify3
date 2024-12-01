import { useState } from "react";
import { FilterIcon, TimeIcon, SourceIcon, EmotionIcon, InfluenceIcon, LocationIcon, TagsIcon } from "../../../assets/icon";
import { FaChevronLeft, FaCaretDown } from "react-icons/fa";
import SourcBox from "./SourceBox";
import EmotionBox from "./EmotionBox";
const Filter = ({ onToggleFilter, props }) => {
  const [isTextVisible, setIsTextVisible] = useState(true); // وضعیت برای نمایش یا مخفی کردن متن "فیلترها"
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // وضعیت برای باز و بسته کردن dropdown لیست
  const [selectedTimeRange, setSelectedTimeRange] = useState("7 روز گذشته"); // برای انتخاب بازه زمانی

  // تابع برای تغییر وضعیت متن
  const toggleTextVisibility = () => {
    setIsTextVisible((prev) => !prev); // تغییر وضعیت نمایش متن
    onToggleFilter(); // تغییر وضعیت فیلترها در کامپوننت والد (Mentions)
  };

  // تابع برای باز و بسته کردن لیست بازه زمانی
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // تابع برای انتخاب یک بازه زمانی
  const handleTimeRangeSelect = (timeRange) => {
    setSelectedTimeRange(timeRange);
    setIsDropdownOpen(false); // بستن dropdown بعد از انتخاب
  };

  return (
    <div className="py-5 px-3">
      <div className={`flex items-center ${isTextVisible ? "justify-between" : "justify-center"} border-b border-b-filterGray pb-3 relative`}>
        <div className="flex items-center">
          <FilterIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {/* نمایش یا مخفی کردن متن "فیلترها" */}
          {isTextVisible && (
            <span className="font-IRANYekanExtra text-base text-secondColor mr-[8px]">
              فیلترها
            </span>
          )}
        </div>
        {isTextVisible ? (
          <div className="bg-white" onClick={toggleTextVisibility}>
            <div>
              <FaChevronLeft fill="#ffc727" />
            </div>
          </div>
        ) : (
          <div onClick={toggleTextVisibility} className="absolute w-[30px] h-[30px] bg-white flex justify-center items-center border border-filterGray rounded-md -right-[24px] top-0">
            <FaChevronLeft fill="#ffc727" className="transform rotate-180" />
          </div>
        )}
      </div>

      {/* بازه زمانی */}
      <div className={`flex items-center ${isTextVisible ? "justify-between" : "justify-center"} my-5`}>
        <div className="flex items-center">
          <TimeIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className="font-IRANYekanBold text-base text-black mr-2">
              انتخاب بازه زمانی
            </span>
          )}
        </div>

        {/* باکس انتخاب بازه زمانی */}
        {isTextVisible && ( <div className="relative">
          <div
            className="border border-midGray rounded-[5px] w-[145px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
            onClick={toggleDropdown}
          >
            <span className="text-midGray">{selectedTimeRange}</span>
            <FaCaretDown fill="#c1c1c1" />
          </div>

          {/* لیست بازه زمانی (Dropdown) */}
          {isDropdownOpen && (
            <div className="absolute left-0 mt-0 w-[145px] bg-white  rounded-md shadow-dropbox-shadow">
              <ul>
                <li
                  onClick={() => handleTimeRangeSelect("7 روز گذشته")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  امروز
                </li>
                <li
                  onClick={() => handleTimeRangeSelect("30 روز گذشته")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                 روز گذشته
                </li>
                <li
                  onClick={() => handleTimeRangeSelect("این ماه")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  7 روز گذشته 
                </li>
                <li
                  onClick={() => handleTimeRangeSelect("ماه گذشته")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  30 روز گذشته 
                </li>
                <li
                  onClick={() => handleTimeRangeSelect("این ماه")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                 سال گذشته
                </li>
                <li
                  onClick={() => handleTimeRangeSelect("ماه گذشته")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  بازه دلخواه
                </li>
              </ul>
            </div>
          )}
        </div>)}
      </div>

      {/* سایر فیلترها */}
      <div className={`flex items-center ${isTextVisible ? "justify-between" : "justify-center"} my-5`}>
        <div className="flex items-center">
          <SourceIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className="font-IRANYekanBold text-base text-black mr-2">
              منابع
            </span>
          )}
        </div>
       
      </div> 
     {isTextVisible &&(
        <SourcBox/>
     )}
      <div className={`flex items-center ${isTextVisible ? "justify-between" : "justify-center"}  ${isTextVisible ? "mt-12" : "my-5"} mb-5`}>
        <div className="flex items-center">
          <EmotionIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className="font-IRANYekanBold text-base text-black mr-2 ">
              احساسات
            </span>
          )}
        </div>
      </div>
      {isTextVisible &&(
        <EmotionBox/>
     )}
      <div className={`flex items-center ${isTextVisible ? "justify-between" : "justify-center"} my-5`}>
        <div className="flex items-center">
          <InfluenceIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className="font-IRANYekanBold text-base text-black mr-2">
              میزان نفوذ
            </span>
          )}
        </div>
      </div>
      <div className={`flex items-center ${isTextVisible ? "justify-between" : "justify-center"} my-5`}>
        <div className="flex items-center">
          <LocationIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className="font-IRANYekanBold text-base text-black mr-2">
              موقعیت جغرافیایی
            </span>
          )}
        </div>
      </div>
      <div className={`flex items-center ${isTextVisible ? "justify-between" : "justify-center"} my-5`}>
        <div className="flex items-center">
          <TagsIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className="font-IRANYekanBold text-base text-black mr-2">
              تگ ها
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Filter;
