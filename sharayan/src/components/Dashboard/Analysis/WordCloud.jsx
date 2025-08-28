import React, { useState } from 'react';
import { CloudIcon } from "../../../assets/icon";
import { FaCaretDown } from "react-icons/fa";
import { DatePicker } from 'zaman';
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

     const [isCustomOpen, setIsCustomOpen] = useState(false);
     const [fromDate, setFromDate] = useState(null); // Date | null
     const [toDate, setToDate] = useState(null);     // Date | null
     const [showFromPicker, setShowFromPicker] = useState(false);
     const [showToPicker, setShowToPicker] = useState(false);
     const [isLocationDropDown,setIsLocationDropDown] = useState(false);
     const formatFa = (d) => {
       if (!d) return "";
       try { return new Intl.DateTimeFormat("fa-IR",{year:"numeric",month:"2-digit",day:"2-digit"}).format(d); }
       catch { return ""; }
     };
     
     
     const applyCustomRange = () => {
       if (!fromDate || !toDate) return;
       // نمایش بازه انتخابی روی دکمه
       setSelectedTimeRange(`${formatFa(fromDate)} تا ${formatFa(toDate)}`);
       setIsTimeDropdownOpen(false);
       setIsCustomOpen(false);
       setShowFromPicker(false);
       setShowToPicker(false);
       // TODO: اینجا درخواست API با fromDate/toDate رو بفرست
     };
       // تابع برای باز و بسته کردن لیست بازه زمانی
       const toggleTimeDropdown = () => {
         setIsTimeDropdownOpen(!isTimeDropdownOpen);
       };
     
       // تابع برای انتخاب یک بازه زمانی
       const handleTimeRangeSelect = (label) => {
         // برای گزینه‌های آماده (غیرِ بازه دلخواه)
         if (label !== "بازه دلخواه") {
           setSelectedTimeRange(label);
           setIsCustomOpen(false);
           setShowFromPicker(false);
           setShowToPicker(false);
           setIsTimeDropdownOpen(false);
           // TODO: اینجا می‌تونی فیلتر API بر اساس label رو صدا بزنی
           return;
         }
       
         // وقتی بازه دلخواه رو زد: باکس سفارشی + باز شدن دیت‌پیکر «از تاریخ»
         setIsCustomOpen(true);
         setIsTimeDropdownOpen(true);
         setShowFromPicker(true);
       };
     const cancelCustomRange = () => {
       setIsCustomOpen(false);
       setShowFromPicker(false);
       setShowToPicker(false);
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
                                                    {/* دکمه انتخاب بازه */}
                                                    <div
                                                      className="border border-midGray rounded-[5px] min-w-[145px] w-auto h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer bg-white"
                                                      onClick={() => setIsTimeDropdownOpen(v => !v)}
                                                    >
                                                      <span className="text-midGray">{selectedTimeRange}</span>
                                                      <FaCaretDown fill="#c1c1c1" />
                                                    </div>
                                                
                                                    {/* لیست بازه‌ها */}
                                                    {isTimeDropdownOpen && (
                                                      <div className="absolute left-0 mt-0 w-[220px] bg-white rounded-md shadow-dropbox-shadow z-50">
                                                        <ul className="max-h-[240px] overflow-auto">
                                                          <li onClick={() => handleTimeRangeSelect("امروز")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">امروز</li>
                                                          <li onClick={() => handleTimeRangeSelect("روز گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">روز گذشته</li>
                                                          <li onClick={() => handleTimeRangeSelect("7 روز گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">7 روز گذشته</li>
                                                          <li onClick={() => handleTimeRangeSelect("30 روز گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">30 روز گذشته</li>
                                                          <li onClick={() => handleTimeRangeSelect("سال گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">سال گذشته</li>
                                                
                                                          {/* گزینه‌ی بازه دلخواه */}
                                                          <li
                                                            onClick={() => handleTimeRangeSelect("بازه دلخواه")}
                                                            className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium ${isCustomOpen ? "bg-gray-50" : ""}`}
                                                          >
                                                            بازه دلخواه
                                                          </li>
                                                        </ul>
                                                
                                                        {/* ساب‌منو: باکس سفید سمت راست دراپ‌دان */}
                                                        {isCustomOpen && (
                                                          <div className="absolute top-0 left-[calc(100%+8px)] w-[360px] bg-white rounded-md shadow-xl z-50 p-4">
                                                
                                                            {/* فلش کوچیک بین دراپ‌دان و ساب‌منو */}
                                                            <div className="absolute top-3 -left-2 w-0 h-0 border-y-[8px] border-y-transparent border-r-[8px] border-r-white drop-shadow" />
                                                
                                                            <div className="font-IRANYekanBold text-gray-500 mb-2">انتخاب بازه دلخواه</div>
                                                
                                                            <div className="flex items-center gap-3">
                                                              {/* از تاریخ */}
                                                              <div className="flex-1">
                                                                <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">از تاریخ</label>
                                                                <DatePicker
                                                                  show={showFromPicker}
                                                                  position="center"
                                                                  direction="rtl"
                                                                  locale="fa"
                                                                  defaultValue={fromDate || undefined}
                                                                  inputClass="w-full h-[38px] border border-gray-300 font-IRANYekanMedium rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]"
                                                                  inputAttributes={{ placeholder: "از تاریخ" }}
                                                                  onChange={(e) => {
                                                                    const d = new Date(e.value);
                                                                    setFromDate(d);
                                                                    setShowFromPicker(false);
                                                                    setShowToPicker(true);
                                                                  }}
                                                                />
                                                              </div>
                                                
                                                              {/* تا تاریخ */}
                                                              <div className="flex-1">
                                                                <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">تا تاریخ</label>
                                                                <DatePicker
                                                                  show={showToPicker}
                                                                  position="center"
                                                                  direction="rtl"
                                                                  locale="fa"
                                                                  defaultValue={toDate || undefined}
                                                                  inputClass="w-full h-[38px] border font-IRANYekanMedium border-gray-300 rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]"
                                                                  inputAttributes={{ placeholder: "تا تاریخ" }}
                                                                  onChange={(e) => {
                                                                    const d = new Date(e.value);
                                                                    setToDate(d);
                                                                    setShowToPicker(false);
                                                                  }}
                                                                />
                                                              </div>
                                                            </div>
                                                
                                                            <div className="flex justify-end gap-2 mt-4">
                                                            
                                                              <button
                                                                onClick={applyCustomRange}
                                                                disabled={!fromDate || !toDate}
                                                                className="px-3 py-1.5 rounded-md text-sm bg-mainColor font-IRANYekanBold hover:bg-bronzs text-white disabled:opacity-50"
                                                              >
                                                                اعمال بازه
                                                              </button>
                                                            </div>
                                                          </div>
                                                        )}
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
