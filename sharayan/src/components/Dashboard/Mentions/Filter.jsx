import { useState } from "react";
import { FilterIcon, TimeIcon, SourceIcon, EmotionIcon, InfluenceIcon, LocationIcon, TagsIcon,SettingIcon } from "../../../assets/icon";
import { FaChevronLeft, FaCaretDown ,FaTimes ,FaSearch,FaPlus,FaTrash,FaPen} from "react-icons/fa";
import MainModal from "../../../components/General/MainModal"
import { InputWithIcon } from "../../General";
import SourcBox from "./SourceBox";
import EmotionBox from "./EmotionBox";
import InfluenceBox from "./InfluenceBox";
import ButtonMain from "../../General/ButtonMain";
import { DatePicker } from "zaman";
const Filter = ({ onToggleFilter, props }) => {
  const [isTextVisible, setIsTextVisible] = useState(true); // وضعیت برای نمایش یا مخفی کردن متن "فیلترها"
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false); // وضعیت برای باز و بسته کردن dropdown لیست
  const [selectedTimeRange, setSelectedTimeRange] = useState("7 روز گذشته"); // برای انتخاب بازه زمانی
  const [isLocationDropDown,setIsLocationDropDown] = useState(false);
  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null); // Date | null
const [toDate, setToDate] = useState(null);     // Date | null
const [showFromPicker, setShowFromPicker] = useState(false);
const [showToPicker, setShowToPicker] = useState(false);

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
const toggleLocationDropDown = () =>{
  setIsLocationDropDown(!isLocationDropDown);
}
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
  const [selectedLocation, setSelectedLocation] = useState("ایران"); // برای انتخاب بازه زمانی
  const [isVisible, setIsVisible] = useState(true);
  const [showTagModal, setShowTagModal] = useState(false);
   // اصلاح اینجا
   const [showConfirmModal, setShowConfirmModal] = useState(false); // وضعیت نمایش مودال تأیید
   const [deleteTagIndex, setDeleteTagIndex] = useState(null); // ذخیره ایندکس تگی که باید حذف شود
 
  const [tags, setTags] = useState([
    "سیاسی",
    "اقتصاد",
    "فیلترینگ",
  ]);
  const [editTagIndex, setEditTagIndex] = useState(null); // ایندکس تگ در حال ویرایش
  const [newTagText, setNewTagText] = useState(""); // متن جدید تگ در حال ویرایش
  const handleEdit = (index) => {
    setEditTagIndex(index); // ایندکس تگ در حال ویرایش را ذخیره می‌کند
    setNewTagText(tags[index]); // متن تگ در حال ویرایش را برای نمایش در اینپوت قرار می‌دهیم
  };
 
  const handleSave = () => {
    if (editTagIndex !== null) {
      const updatedTags = [...tags];
      updatedTags[editTagIndex] = newTagText;
      setTags(updatedTags);
      setEditTagIndex(null);
      setNewTagText("");
    
    }
  };

  const [editTag,setEditTag] = useState(false);
  const [newTag, setNewTag] = useState("");
  
  // تابع برای تغییر وضعیت متن
  const toggleTextVisibility = () => {
    setIsTextVisible((prev) => !prev); // تغییر وضعیت نمایش متن
    onToggleFilter(); // تغییر وضعیت فیلترها در کامپوننت والد (Mentions)
  };


  const handleLocationSelect = (location) =>{
    setSelectedLocation(location);
    setIsLocationDropDown(false);
  }
  const toggleTagModal = () => {
    setShowTagModal((prev) => !prev); // تغییر وضعیت برای نمایش یا مخفی کردن مدال
  };

  // تابع برای حذف کردن div
 

  // تابع برای حذف تگ
  // const handleRemove = (index) => {
  //   // حذف تگ از آرایه
  //   setTags((prevTags) => prevTags.filter((_, i) => i !== index));
  // };
    // باز کردن مودال تأیید حذف
    const handleRemove = (index) => {
      setDeleteTagIndex(index);
      setShowTagModal(false);
      setShowConfirmModal(true); // نمایش مودال تأیید
    };
  const handleAddTag = () => {
    if (newTag.trim() !== "") {
      setTags((prevTags) => [...prevTags, newTag.trim()]); // اضافه کردن تگ به لیست
      setNewTag(""); // پاک کردن TextBox
    }
  };



  // حذف تگ پس از تأیید
  const confirmDelete = () => {
    if (deleteTagIndex !== null) {
      const updatedTags = tags.filter((_, i) => i !== deleteTagIndex);
      setTags(updatedTags);
      setShowConfirmModal(false); // بستن مودال تأیید
      setDeleteTagIndex(null); // پاک کردن ایندکس حذف
      showTagModal(true);
    }
  };

  // لغو حذف
  const cancelDelete = () => {
    setShowConfirmModal(false); // بستن مودال تأیید
    setDeleteTagIndex(null); // پاک کردن ایندکس حذف
  };
  return (
    <div className="py-5 b1115:py-3 px-3 b1115:flex b1115:flex-wrap">
      <div className={`flex b1115:w-full items-center ${isTextVisible ? "justify-between" : "justify-center"} border-b border-b-filterGray pb-3 relative`}>
        <div className="flex items-center">
          
          <FilterIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          
          {/* نمایش یا مخفی کردن متن "فیلترها" */}
          {isTextVisible && (
            <span className="font-IRANYekanExtra text-base text-secondColor mr-[8px]">
              فیلترها
            </span>
          )}
        </div>
      <div className="flex items-center">
      <div className=" h-[40px] ml-3">
        <ButtonMain color="white">
          <p className="text-mainColor">
          حذف فیلترها 
          </p>
        </ButtonMain>
        </div>
        {isTextVisible ? (
          <div className="bg-white b1115:hidden"  onClick={toggleTextVisibility}>
            <div className="hover:cursor-pointer">
              <FaChevronLeft fill="#ffc727" />
            </div>
          </div>
        ) : (
          <div onClick={toggleTextVisibility} className="hover:cursor-pointer absolute w-[30px] h-[30px] bg-white flex justify-center items-center border border-filterGray rounded-md -right-[24px] top-0">
            <FaChevronLeft fill="#ffc727" className="transform rotate-180" />
          </div>
        )}
      </div>
      </div>

      {/* بازه زمانی */}
      <div className={`flex items-center b1115:justify-start b1115:ml-8 ${isTextVisible ? "justify-between" : "justify-center"} my-5 b1115:my-3`}>
        <div className="flex items-center b1115:ml-4 ml-2">
          <TimeIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className="font-IRANYekanBold text-base text-black mr-2">
              انتخاب بازه زمانی
            </span>
          )}
        </div>

        {/* باکس انتخاب بازه زمانی */}
        {isTextVisible && (
  <div className="relative">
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
)}

      </div>

      {/* سایر فیلترها */}
      <div className="b1115:flex b1115:justify-start b1115:items-center">
      <div className={`flex items-center b1115:justify-start ${isTextVisible ? "justify-between" : "justify-center"} my-5 b1115:my-3`}>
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
     </div>
     <div className="b1115:flex b1115:justify-start b1115:items-center">
      <div className={`flex items-center b1115:ml-4 b1115:justify-start ${isTextVisible ? "justify-between" : "justify-center"}  ${isTextVisible ? "mt-12" : "my-5"} mb-5 b1115:my-3`}>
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
     </div>
     <div className="b1115:flex b1115:justify-start b1115:items-center b1115:min-w-[370px] b1115:md:min-w-[310px] md:flex-col md:items-start ">
      <div className={`flex items-center b1115:ml-4 b1115:justify-start md:w-full  ${isTextVisible ? "justify-between" : "justify-center"} ${isTextVisible ? "mt-12" : "my-5"} mb-5 b1115:my-3`}>
        <div className="flex items-center md:w-full md:justify-start">
          <InfluenceIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className="font-IRANYekanBold text-base b1115:min-w-[74px] text-black mr-2">
              میزان نفوذ
            </span>
          )}
        </div>
      </div>
      {isTextVisible &&(
        <InfluenceBox/>
     )}
     </div>
     <div className="b1115:flex b1115:justify-start b1115:items-center b1115:min-w-[248.5px] b1115:ml-8">
      <div className={`flex items-center b1115:ml-4 b1115:justify-start ${isTextVisible ? "justify-between" : "justify-center"} ${isTextVisible ? "mt-12" : "my-5"} mb-5 b1115:my-3`}>
        <div className="flex items-center">
          <LocationIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className="font-IRANYekanBold text-base text-black mr-2">
              موقعیت جغرافیایی
            </span>
          )}
        </div>
      </div>
      {isTextVisible && ( <div className="relative">
          <div
            className="border border-midGray rounded-[5px] w-full h-[35px]  font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
            onClick={toggleLocationDropDown}
          >
            <span className="text-midGray">{selectedLocation}</span>
            <FaCaretDown fill="#c1c1c1" />
          </div>

          {/* لیست بازه زمانی (Dropdown) */}
          {isLocationDropDown && (
            <div className="absolute left-0 mt-0 w-full bg-white  rounded-md shadow-dropbox-shadow">
              <ul>
                <li
                  onClick={() => handleLocationSelect("ایران")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  ایران
                </li>
                <li
                  onClick={() => handleLocationSelect("فرانسه")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                 فرانسه
                </li>
                <li
                  onClick={() => handleLocationSelect("چین")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  چین
                </li>
                <li
                  onClick={() =>handleLocationSelect("لهستان")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  لهستان
                </li>
                <li
                  onClick={() => handleLocationSelect("اسپانیا")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                اسپانیا
                </li>
                <li
                  onClick={() => handleLocationSelect("روسیه")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  روسیه
                </li>
              </ul>
            </div>
          )}
        </div>)}
        </div>
        <div className="b1115:flex b1115:justify-start b1115:items-center b1115:mt-2">
        <div className={`flex items-center b1115:ml-3 b1115:justify-start ${isTextVisible ? "justify-between" : "justify-center"} ${isTextVisible ? "mt-12" : "my-5"} mb-5 b1115:my-3`}>
        <div className={`flex items-center ${isTextVisible ? "justify-between" : "justify-center"} w-full`}>
          <div className="flex b1115:ml-3">
            <TagsIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
            {isTextVisible && (
              <span className="font-IRANYekanBold text-base text-black mr-2">
                تگ ها
              </span>
            )}
          </div>
          {isTextVisible && (
            <div className="hover:cursor-pointer" onClick={toggleTagModal}>
              <SettingIcon />
            </div>
          )}
        </div>
      </div>

      {/* نمایش تگ‌ها */}
      {isTextVisible && (
        <div className="flex flex-wrap">
          {tags.map((tag, index) => (
            <div key={index} className="flex ml-2 items-center justify-between py-1 px-2 mb-2 b1115:mb-1 min-w-[100px] bg-lightYellow h-[30px] rounded-full">
              <span className="text-mainColor font-IRANYekanMedium text-[12px]">{tag}</span>
              <div onClick={() => handleRemove(index)} className="hover:cursor-pointer h-[20px] w-[20px] mr-2 rounded-full bg-mainColor flex items-center justify-center">
                <FaTimes className="text-white" fontSize={12} />
              </div>
            </div>
          ))}
        </div>
      )}
      </div>

      {/* نمایش مدال */}
      {showTagModal && (
         <MainModal w={"40%"} title={"مدیریت تگ‌ها"} buttonName={"ذخیره"} setShowModal={setShowTagModal}>
         <InputWithIcon
           marginBlock="10px"
           placeholder="جستجو کنید ..."
           icon={<FaSearch />}
         />
   
         <span className="font-IRANYekanBold text-base text-black">
           افزودن تگ جدید
         </span>
         <div className="flex items-center justify-between my-2">
           <InputWithIcon
             placeholder="عنوان تگ جدید را بنویسید"
             value={newTag} // مقدار ورودی از State
             onChange={(e) => setNewTag(e.target.value)} // ذخیره مقدار ورودی
           />
           <button
             onClick={handleAddTag} // اضافه کردن تگ به لیست
             className="bg-mainColor mr-2 w-[40px] h-[40px] hover:cursor-pointer rounded-lg shadow-smallyellow flex justify-center items-center"
           >
             <FaPlus fill="#fff" />
           </button>
         </div>
   
         <span className="font-IRANYekanBold text-base text-black">
           لیست تگ‌ها
         </span>
         <div className="max-h-[200px] overflow-y-auto">
         {tags.map((tag, index) => (
        <div key={index} className="my-2 bg-[#efefef] w-full rounded-md p-2 flex justify-between items-center">
          {/* اگر تگ در حال ویرایش است اینپوت نمایش داده می‌شود */}
          {editTagIndex === index ? (
            <div className="flex items-center justify-between">
            
              <InputWithIcon
                placeholder="مقدار جدید تگ"
                value={newTagText}
                onChange={(e) => setNewTagText(e.target.value)}
                // بروزرسانی متن وارد شده
              />
            
       
              <button onClick={handleSave} className="ml-2 bg-mainColor text-white px-2 py-1 rounded-md font-IRANYekanMedium mr-2 h-[40px]">
              ذخیره
            </button>
              </div>
          ) : (
            <span className="text-sm font-IRANYekanMedium">{tag}</span> // اگر تگ در حالت عادی باشد، فقط نام تگ را نمایش می‌دهیم
          )}

          {/* دکمه‌های ویرایش و حذف */}
          <div className="flex items-center justify-between">
            {editTagIndex === index ? (
              // وقتی تگ در حال ویرایش است دکمه‌ها غیر فعال می‌شوند
              <span></span>
            ) : (
              <>
                <div
                  onClick={() => handleEdit(index)} // شروع ویرایش
                  className="w-[35px] h-[35px] bg-lightYellow rounded-full flex justify-center items-center hover:cursor-pointer"
                >
                  <FaPen fill="#f7ba34" />
                </div>
                <div
                onClick={() => handleRemove(index)}
                className="w-[35px] h-[35px] bg-lightRed rounded-full flex justify-center items-center mr-2 hover:cursor-pointer"
              >
                <FaTrash fill="#ff0012" />
              </div>
              </>
            )}
          </div>
        </div>
      ))}
         </div>
       </MainModal>
      )}
       {showConfirmModal && (
        <MainModal
        
          w={"10%"}
          title={"تأیید حذف"}
          
          buttonName={null}
        >
          <p className="text-center text-black font-IRANYekanMedium my-4">
           آیا از حذف تگ انتخاب شده اطمینان دارید ؟
          </p>
          <div className="flex justify-center mt-4">
            <button
              onClick={confirmDelete}
              className="bg-redBg text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
            >
              بله
            </button>
            <button
              onClick={cancelDelete}
              className="bg-gray-300 text-black px-4 py-2 rounded-md font-IRANYekanBold mx-2"
            >
              خیر
            </button>
          </div>
        </MainModal>
      )}
    </div>
  );
};
   

export default Filter;
