import React, { useState } from 'react';
import { CloudIcon } from "../../../assets/icon";
import { FaCaretDown } from "react-icons/fa";

// داده های ابر کلمات
const wordCloud = [
  { word: "قانون تجارت الکترونیک", size: 'text-xl', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'جمهوری اسلامی ایران', size: 'text-xl', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'مسعود پزشکیان', size: 'text-4xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'کاربران', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'مصر', size: 'text-xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'مبادلات الکترونیکی', size: 'text-xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'ناشران خبر', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'فیلترینگ خبر', size: 'text-2xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'دولت چهاردهم', size: 'text-xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'دکتر پزشکیان', size: 'text-4xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'دولت ایران', size: 'text-2xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'منبع خبر', size: 'text-xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'مجلس و شورای اسلامی', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'واتساپ', size: 'text-3xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'گوگل پلی', size: 'text-xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'شورای عالی فضای مجازی', size: 'text-2xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
];


// تابع برای تصادفی کردن ترتیب کلمات
const shuffleArray = (array) => {
  let shuffledArray = [...array];
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }
  return shuffledArray;
};

const WordCloudComponent = () => {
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
          <CloudIcon fill="#c1c1c1" />
          <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
            ابر کلمات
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

      {/* باکس ابر کلمات */}
      <div className="p-4 rounded-lg bg-white w-full">
        <div className="flex flex-wrap justify-center gap-3 py-[20px]">
          {shuffleArray(wordCloud).map((item, index) => (
            <span
              key={index}
              className={`cursor-pointer hover:text-mainColor ${item.color} transition-all ${item.size} ${item.font}`}
            >
              {item.word}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default WordCloudComponent;
