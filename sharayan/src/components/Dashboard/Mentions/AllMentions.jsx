import { MentionsIcon } from "../../../assets/icon";
import { FaCaretDown } from "react-icons/fa";
import { useState } from "react";
import MentionCard from "./MentionCard";
import { Telegram,Twitter,YoutubeIcon } from "../../../assets/icon";

const AllMentions = ({ props }) => {
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false); // وضعیت باز و بسته شدن دراپ‌داون مرتب‌سازی
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false); // وضعیت باز و بسته شدن دراپ‌داون وضعیت خواندن
  const [selectedSortOption, setSelectedSortOption] = useState("جدیدترین"); // مقدار پیش‌فرض مرتب‌سازی
  const [selectedStatusOption, setSelectedStatusOption] = useState("همه"); // مقدار پیش‌فرض وضعیت خواندن

  const toggleSortDropdown = () => {
    setIsSortDropdownOpen((prev) => !prev); // تغییر وضعیت دراپ‌داون مرتب‌سازی
  };

  const toggleStatusDropdown = () => {
    setIsStatusDropdownOpen((prev) => !prev); // تغییر وضعیت دراپ‌داون وضعیت خواندن
  };

  const handleSelectSortOption = (option) => {
    setSelectedSortOption(option); // ذخیره مقدار انتخاب‌شده مرتب‌سازی
    setIsSortDropdownOpen(false); // بستن دراپ‌داون پس از انتخاب
  };

  const handleSelectStatusOption = (option) => {
    setSelectedStatusOption(option); // ذخیره مقدار انتخاب‌شده وضعیت خواندن
    setIsStatusDropdownOpen(false); // بستن دراپ‌داون پس از انتخاب
  };

  const sortOptions = [
    "جدیدترین",
    "قدیمی‌ترین",
    "محبوب‌ترین",

  ]; // مقادیر مرتب‌سازی

  const statusOptions = [
    "خوانده شده",
    "خوانده نشده",
    "همه",
  ]; // مقادیر وضعیت خواندن

  return (
    <>
      <div className="flex items-center justify-between">
        {/* بخش عنوان */}
        <div className="flex items-center">
          <MentionsIcon width="25px" height="25px" fill="#2e3f59" />
          <span className="pageTitle">منشن‌ها</span>
          <span className="font-IRANYekanExtra text-secondColor ml-2">/</span>
          <span className="font-IRANYekanExtra text-mainColor text-[15px]">
            دیجی‌کالا
          </span>
        </div>

        {/* بخش مرتب‌سازی و وضعیت */}
        <div className="flex items-center gap-1">
          {/* باکس مرتب‌سازی */}
          <div className="flex items-center relative">
            <span className="font-IRANYekanExtra text-secondColor ml-2">
              مرتب سازی:
            </span>
         <div className="relative">
         <div
              className="border border-midGray rounded-[5px] w-[120px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
              onClick={toggleSortDropdown}
            >
              <span className="text-midGray">{selectedSortOption}</span>
              <FaCaretDown fill="#c1c1c1" />
            </div>

            {/* دراپ‌داون مرتب‌سازی */}
            {isSortDropdownOpen && (
              <div className="absolute right-0 mt-1 w-[120px] bg-white rounded-md shadow-dropbox-shadow z-10">
                <ul>
                  {sortOptions.map((option, index) => (
                    <li
                      key={index}
                      onClick={() => handleSelectSortOption(option)}
                      className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
         </div>

          {/* باکس وضعیت خواندن */}
          <div className="flex items-center relative">
           
            <div className="relative">
            <div
              className="border border-midGray rounded-[5px] w-[120px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
              onClick={toggleStatusDropdown}
            >
              <span className="text-midGray">{selectedStatusOption}</span>
              <FaCaretDown fill="#c1c1c1" />
            </div>

            {/* دراپ‌داون وضعیت خواندن */}
            {isStatusDropdownOpen && (
              <div className="absolute right-0 mt-1 w-[120px] bg-white rounded-md shadow-dropbox-shadow z-10">
                <ul>
                  {statusOptions.map((option, index) => (
                    <li
                      key={index}
                      onClick={() => handleSelectStatusOption(option)}
                      className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    
      <MentionCard 
        imageSrc="Telegram"
        title="کانال اطلاع رسانی مهندس رضوی"
        socialName="تلگرام"
        follower="12 دنبال کننده"
        influence="میزان نفوذ 5/10"
        date="1403/07/05"
        time="12:43"
        emotion="مثبت"
        text="لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی"
      />
    </>
  );
};

export default AllMentions;
