import React, { useState } from 'react';
import { CloudIcon } from "../../../assets/icon";
import { FaCaretDown } from "react-icons/fa";

// داده های ابر کلمات
const wordCloud = [
  { word: 'گجت هوشمند', size: 'text-2xl', font: 'font-IRANYekanMedium', color: 'text-red' },
  { word: 'دیجی کالا', size: 'text-xl', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'خرید آنلاین', size: 'text-3xl', font: 'font-IRANYekanExtra', color: 'text-green' },
  { word: 'تکنولوژی روز', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-red' },
  { word: 'موبایل هوشمند', size: 'text-4xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'لوازم خانگی دیجیتال', size: 'text-xl', font: 'font-IRANYekanExtra', color: 'text-green' },
  { word: 'گوشی همراه', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-green' },
  { word: 'کامپیوتر شخصی', size: 'text-2xl', font: 'font-IRANYekanExtra', color: 'text-red' },
  { word: 'تلویزیون هوشمند', size: 'text-xl', font: 'font-IRANYekanBold', color: 'text-green' },
  { word: 'دوربین حرفه‌ای', size: 'text-3xl', font: 'font-IRANYekanExtra', color: 'text-red' },
  { word: 'لپ تاپ گیمینگ', size: 'text-2xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'هدفون بی‌سیم', size: 'text-4xl', font: 'font-IRANYekanExtra', color: 'text-green' },
  { word: 'مچ بند هوشمند', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-red' },
  { word: 'گجت سلامتی', size: 'text-2xl', font: 'font-IRANYekanExtra', color: 'text-green' },
  { word: 'پوشیدنی هوشمند', size: 'text-xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'تبلت اندرویدی', size: 'text-3xl', font: 'font-IRANYekanExtra', color: 'text-red' },
  { word: 'خرید گجت‌های هوشمند', size: 'text-xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'محصولات دیجی کالا', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-red' },
  { word: 'ساعت هوشمند', size: 'text-xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'دوربین مداربسته', size: 'text-2xl', font: 'font-IRANYekanExtra', color: 'text-green' },
  { word: 'دستگاه ورزشی خانگی', size: 'text-3xl', font: 'font-IRANYekanExtra', color: 'text-green' },
  { word: 'اسپیکر بلوتوث', size: 'text-4xl', font: 'font-IRANYekanBold', color: 'text-midGray' },
  { word: 'لوازم الکترونیکی', size: 'text-2xl', font: 'font-IRANYekanMedium', color: 'text-red' },
  { word: 'گجت جدید', size: 'text-lg', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'موبایل‌های هوشمند', size: 'text-xl', font: 'font-IRANYekanExtra', color: 'text-midGray' },
  { word: 'آی پاد لمسی', size: 'text-3xl', font: 'font-IRANYekanExtra', color: 'text-red' },
  { word: 'فناوری پیشرفته', size: 'text-2xl', font: 'font-IRANYekanBold', color: 'text-green' },
  { word: 'دیجی کالا تخفیف', size: 'text-3xl', font: 'font-IRANYekanExtra', color: 'text-red' },
  { word: 'خرید گجت‌های آنلاین', size: 'text-xl', font: 'font-IRANYekanMedium', color: 'text-midGray' },
  { word: 'محصولات فناوری', size: 'text-2xl', font: 'font-IRANYekanBold', color: 'text-green' },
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
