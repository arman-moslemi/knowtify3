import React, { useState } from 'react';
import { HashtagIcon } from "../../../assets/icon";
import { FaCaretDown } from "react-icons/fa";

// داده های ابر کلمات
const wordCloud = [
    { word: '#گجت_هوشمند', size: 'text-2xl', font: 'font-IRANYekanMedium' },
    { word: '#دیجی_کالا', size: 'text-xl', font: 'font-IRANYekanMedium' },
    { word: '#خرید_آنلاین', size: 'text-3xl', font: 'font-IRANYekanExtra' },
    { word: '#تکنولوژی', size: 'text-lg', font: 'font-IRANYekanMedium' },
    { word: '#موبایل', size: 'text-4xl', font: 'font-IRANYekanBold' },
    { word: '#لوازم_خانگی', size: 'text-xl', font: 'font-IRANYekanExtra' },
    { word: '#گوشی', size: 'text-lg', font: 'font-IRANYekanMedium' },
    { word: '#کامپیوتر', size: 'text-2xl', font: 'font-IRANYekanExtra' },
    { word: '#تلویزیون', size: 'text-xl', font: 'font-IRANYekanBold' },
    { word: '#دوربین', size: 'text-3xl', font: 'font-IRANYekanExtra' },
    { word: '#لپ_تاپ', size: 'text-2xl', font: 'font-IRANYekanBold' },
    { word: '#هدفون', size: 'text-4xl', font: 'font-IRANYekanExtra' },
    { word: '#مچ_بند_هوشمند', size: 'text-lg', font: 'font-IRANYekanMedium' },
    { word: '#گجت_سلامتی', size: 'text-2xl', font: 'font-IRANYekanExtra' },
    { word: '#پوشیدنی_هوشمند', size: 'text-xl', font: 'font-IRANYekanBold' },
    { word: '#تبلت', size: 'text-3xl', font: 'font-IRANYekanExtra' },
    { word: '#خرید_گجت', size: 'text-xl', font: 'font-IRANYekanExtra' },
    { word: '#محصولات_دیجی_کالا', size: 'text-lg', font: 'font-IRANYekanMedium' },
    { word: '#ساعت_هوشمند', size: 'text-xl', font: 'font-IRANYekanBold' },
    { word: '#دوربین_مداربسته', size: 'text-2xl', font: 'font-IRANYekanExtra' },
    { word: '#دستگاه_ورزشی', size: 'text-3xl', font: 'font-IRANYekanExtra' },
    { word: '#اسپیکر', size: 'text-4xl', font: 'font-IRANYekanBold' },
    { word: '#لوازم_الکترونیکی', size: 'text-2xl', font: 'font-IRANYekanMedium' },
    { word: '#گجت_جدید', size: 'text-lg', font: 'font-IRANYekanMedium' },
    { word: '#موبایل_هوشمند', size: 'text-xl', font: 'font-IRANYekanExtra' },
    { word: '#آی_پاد', size: 'text-3xl', font: 'font-IRANYekanExtra' },
    { word: '#فناوری_نوین', size: 'text-2xl', font: 'font-IRANYekanBold' },
    { word: '#دیجی_کالا_تخفیف', size: 'text-3xl', font: 'font-IRANYekanExtra' },
    { word: '#خرید_گجت_آنلاین', size: 'text-xl', font: 'font-IRANYekanMedium' },
    { word: '#محصولات_تکنولوژی', size: 'text-2xl', font: 'font-IRANYekanBold' },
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

const TrendingHashtags = () => {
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
          <HashtagIcon fill="#c1c1c1" />
          <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
            هشتگ‌های ترند شده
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
              className={`cursor-pointer hover:text-mainColor text-[#c1c1c1] transition-all ${item.size} ${item.font}`}
            >
              {item.word}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default TrendingHashtags;
