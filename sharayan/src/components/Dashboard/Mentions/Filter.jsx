import { useState, useEffect } from "react";
import { FilterIcon, TimeIcon, SourceIcon, EmotionIcon, InfluenceIcon, LocationIcon, TagsIcon, SettingIcon } from "../../../assets/icon";
import { FaChevronLeft, FaChevronRight,FaCaretDown, FaTimes, FaSearch, FaPlus, FaTrash, FaPen } from "react-icons/fa";
import MainModal from "../../../components/General/MainModal"
import { InputWithIcon } from "../../General";
import SourcBox from "./SourceBox";
import EmotionBox from "./EmotionBox";
import InfluenceBox from "./InfluenceBox";
import ButtonMain from "../../General/ButtonMain";
import DatePicker from "react-multi-date-picker"
import { useTranslation } from "react-i18next";
// نکته: این کامپوننت انتظار دارد از والد، props های زیر بیاید:
// setFilters: تابع ست‌کردن استیت فیلترها در والد
// filter: شیء فیلتر فعلی والد
const Filter = ({ onToggleFilter, setFilters, filters, tagss, recheck, setRecheck }) => {
  const { t, i18n } = useTranslation("mention");
  const isFA = (i18n.language || "fa").startsWith("fa");
const dir = isFA ? "rtl" : "ltr";
  const [isTextVisible, setIsTextVisible] = useState(true);
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState(t("ranges.last30"));
  const [isLocationDropDown, setIsLocationDropDown] = useState(false);
  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null); // Date | null
  const [toDate, setToDate] = useState(null);     // Date | null
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  // --- Helpers: تاریخ ---
  const startOfDay = (d) => {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  };
  const endOfDay = (d) => {
    const x = new Date(d);
    x.setHours(23, 59, 59, 999);
    return x;
  };
  const formatFa = (d) => {
    if (!d) return "";
    try { return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "2-digit", day: "2-digit" }).format(d); }
    catch { return ""; }
  };
  // خروجی برای API: YYYY-MM-DD
  const formatDateForAPI = (date) => date.toISOString().slice(0, 10);
  const formatEn = (d) => {
    if (!d) return "";
    try { return new Intl.DateTimeFormat("en-GB", { year: "numeric", month: "2-digit", day: "2-digit" }).format(d); }
    catch { return ""; }
  };
  
  const formatForLabel = (d) => (isFA ? formatFa(d) : formatEn(d));
  
  // ست‌کردن روی فیلتر والد
  const applyRangeToFilter = (start, end) => {
    // به تاریخ روزانه normalize می‌کنیم
    const s = startOfDay(start);
    const e = endOfDay(end);

    setFilters((prev) => ({
      ...prev,
      started_at: formatDateForAPI(s),
      finished_at: formatDateForAPI(e),
    }));
  };

  const applyCustomRange = () => {
    if (!fromDate || !toDate) return;

    // اگر کاربر اشتباهی برعکس انتخاب کرد، swap
    let s = fromDate;
    let e = toDate;
    if (s > e) [s, e] = [e, s];

    // نمایش بازه انتخابی روی دکمه
    setSelectedTimeRange(`${formatForLabel(s)} ${isFA ? "تا" : "to"} ${formatForLabel(e)}`);


    // ست‌کردن در فیلترها برای API
    applyRangeToFilter(s, e);

    // بستن UI
    setIsTimeDropdownOpen(false);
    setIsCustomOpen(false);
    setShowFromPicker(false);
    setShowToPicker(false);
  };

  const toggleTimeDropdown = () => setIsTimeDropdownOpen((v) => !v);
  const toggleLocationDropDown = () => setIsLocationDropDown((v) => !v);

  // بازه‌های از پیش تعریف‌شده
  const getPredefinedRange = (label) => {
    const now = new Date();
    switch (label) {
      case "امروز": {
        return { start: startOfDay(now), end: endOfDay(now) };
      }
      case "روز گذشته": {
        const y = new Date(now);
        y.setDate(y.getDate() - 1);
        return { start: startOfDay(y), end: endOfDay(y) };
      }
      case "7 روز گذشته": {
        // شامل امروز: ۷ روز کامل تا پایان امروز
        const s = new Date(now);
        s.setDate(s.getDate() - 6);
        return { start: startOfDay(s), end: endOfDay(now) };
      }
      case "30 روز گذشته": {
        const s = new Date(now);
        s.setDate(s.getDate() - 29);
        return { start: startOfDay(s), end: endOfDay(now) };
      }
      // case "سال گذشته": {
      //   const s = new Date(now);
      //   s.setFullYear(s.getFullYear() - 1);
      //   return { start: startOfDay(s), end: endOfDay(now) };
      // }
      default:
        return null;
    }
  };

  // انتخاب بازه آماده/دلخواه
  const handleTimeRangeSelect = (label) => {
    if (label !== t("filters.time.custom")) {
      setSelectedTimeRange(label);
      setIsCustomOpen(false);
      setShowFromPicker(false);
      setShowToPicker(false);
      setIsTimeDropdownOpen(false);

      const range = getPredefinedRange(label);
      if (range) {
        applyRangeToFilter(range.start, range.end);
      }
      return;
    }

    // بازه دلخواه
    setIsCustomOpen(true);
    setIsTimeDropdownOpen(true);
    setShowFromPicker(true);
  };

  const cancelCustomRange = () => {
    setIsCustomOpen(false);
    setShowFromPicker(false);
    setShowToPicker(false);
  };

  // --- بقیه state ها (لوکیشن، تگ‌ها و ...) مثل قبل ---
  const [selectedLocation, setSelectedLocation] = useState("ایران");
  const [isVisible, setIsVisible] = useState(true);
  const [showTagModal, setShowTagModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [deleteTagIndex, setDeleteTagIndex] = useState(null);
  const [tags, setTags] = useState(tagss);
  const [editTagIndex, setEditTagIndex] = useState(null);
  const [newTagText, setNewTagText] = useState("");
  const handleEdit = (index) => {
    setEditTagIndex(index);
    setNewTagText(tags[index]);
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
  const [editTag, setEditTag] = useState(false);
  const [newTag, setNewTag] = useState("");

  const toggleTextVisibility = () => {
    setIsTextVisible((prev) => !prev);
    onToggleFilter();
  };

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    setIsLocationDropDown(false);
    setFilters((prev) => ({
      ...prev,

      // در صورت تمایل می‌تونی بقیه فیلدها رو هم ریست کنی:
      sources: [],
      // sentiment: [],
      // tags: [],
      // author_score_min: 0,
      // author_score_max: 0,
      // sort: ""
    }));
  };
  const toggleTagModal = () => setShowTagModal((prev) => !prev);

  const handleRemove = (index) => {
    setDeleteTagIndex(index);
    setShowTagModal(false);
    setShowConfirmModal(true);
  };
  const handleAddTag = () => {
    if (newTag.trim() !== "") {
      setTags((prevTags) => [...prevTags, newTag.trim()]);
      setNewTag("");
    }
  };
  const confirmDelete = () => {
    if (deleteTagIndex !== null) {
      const updatedTags = tags.filter((_, i) => i !== deleteTagIndex);
      setTags(updatedTags);
      setShowConfirmModal(false);
      setDeleteTagIndex(null);
      setShowTagModal(true);
    }
  };
  const cancelDelete = () => {
    setShowConfirmModal(false);
    setDeleteTagIndex(null);
  };

  // ریست فیلترها (دکمه «حذف فیلترها»)
  const clearFilters = () => {
    setSelectedTimeRange(t("ranges.last30"));

    setFromDate(null);
    setToDate(null);
    setIsCustomOpen(false);
    setIsTimeDropdownOpen(false);
    // پاک کردن تاریخ‌ها در فیلتر والد
    setFilters((prev) => ({
      ...prev,
      started_at: "",
      finished_at: "",
      // در صورت تمایل می‌تونی بقیه فیلدها رو هم ریست کنی:
      // sources: [],
      // sentiment: [],
      // tags: [],
      // author_score_min: 0,
      // author_score_max: 0,
      // sort: ""
    }));
  };

  useEffect(() => {
    // set default range = 7 days ago until today
    const range = getPredefinedRange(t("ranges.last30"));
    if (range) {
      applyRangeToFilter(range.start, range.end);
      setSelectedTimeRange(t("ranges.last30"));

    }
  }, []);
  const toggleTag = (tag) => {
    setFilters((prev) => {
      const cur = prev.tags || [];
      const next = cur.includes(tag)
        ? cur.filter((t) => t !== tag)      // اگر بود، بردار
        : [...cur, tag];                    // اگر نبود، اضافه کن
      return { ...prev, tags: next };
    });
  };

  return (
    <div className="py-5 b1115:py-3 px-3 b1115:block b1115:flex-wrap">
      <div className={`flex b1115:w-full items-center ${isTextVisible ? "justify-between" : "justify-center"} border-b border-b-filterGray pb-3 relative`}>
        <div className="flex items-center">
          <FilterIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className={`font-IRANYekanExtra text-base text-secondColor ${isFA? "mr-[8px]" : "ml-[8px]"} `}>
              {t('filters.panelTitle')}
            </span>
          )}
        </div>
        <div className="flex items-center">
          <div className={` h-[40px] ml-3 ${isTextVisible ? "block" : "hidden"}`} onClick={clearFilters}>
            <ButtonMain btFunction={() => {
              window.location.reload()
              // setFilters({
              //   started_at: "",
              //   finished_at: "",
              //   sources: ["twitter", "telegram", "instagram"],
              //   sentiment: [-1, 0, 1],
              //   tags: [],
              //   author_score_min: 0,
              //   author_score_max: 100,
              //   sort: "published_at",
              //   favourite: null
              // }); setRecheck(!recheck)
            }} color="white">
              <p className="text-mainColor">
              {t('filters.clearButton')}
              </p>
            </ButtonMain>
          </div>
          {isTextVisible ? (
            <div className="bg-white b1115:hidden" onClick={toggleTextVisibility}>
              <div className="hover:cursor-pointer">
                {isFA ? <FaChevronLeft fill="#ffc727" /> : <FaChevronRight fill="#ffc727" />}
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
      <div className={`flex items-center b1115:justify-between b1115:w-full  b1115:ml-0 ${isTextVisible ? "justify-between" : "justify-center"} my-5 b1115:my-3`}>
        <div className="flex items-center b1115:ml-4 ml-2">
          <TimeIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
          {isTextVisible && (
            <span className={`font-IRANYekanBold text-base text-black ${isFA? "mr-2" : "ml-2"}`}>
               {t('filters.time.label')}
            </span>
          )}
        </div>

        {isTextVisible && (
          <div className="relative">
            {/* دکمه انتخاب بازه */}
            <div
                className={`border border-midGray rounded-[5px] min-w-[145px] w-auto h-[35px] ${isFA? "font-IRANYekanMedium" : "font-TimesNewRoman"} text-midGray px-[10px] flex items-center justify-between cursor-pointer bg-white`}
                onClick={toggleTimeDropdown}
            >
              <span className="text-midGray">{selectedTimeRange}</span>
              <FaCaretDown fill="#c1c1c1" />
            </div>

            {/* لیست بازه‌ها */}
            {isTimeDropdownOpen && (
              <div className="absolute left-0 mt-0 w-[220px] bg-white rounded-md shadow-dropbox-shadow z-50">
                <ul className="max-h-[240px] overflow-auto">
                <li onClick={() => handleTimeRangeSelect(t("ranges.today"))} className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.today")}</li>
<li onClick={() => handleTimeRangeSelect(t("ranges.yesterday"))} className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.yesterday")}</li>
<li onClick={() => handleTimeRangeSelect(t("ranges.last7"))} className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.last7")}</li>
<li onClick={() => handleTimeRangeSelect(t("ranges.last30"))} className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t("ranges.last30")}</li>
<li
  onClick={() => handleTimeRangeSelect(t("filters.time.custom"))}
  className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} ${isCustomOpen ? "bg-gray-50" : ""}`}
>
  {t("filters.time.custom")}
</li>

                </ul>

                {/* ساب‌منو: باکس سفید سمت راست دراپ‌دان */}
                {isCustomOpen && (
                  <div className={`absolute top-0 ${isFA ? "left-[calc(100%+8px)]" : "right-[calc(100%+8px)]"} w-[360px] bg-white rounded-md shadow-xl z-50 p-4`}>
                    {/* فلش کوچیک */}
                    <div className="absolute top-3 -left-2 w-0 h-0 border-y-[8px] border-y-transparent border-r-[8px] border-r-white drop-shadow" />

                    <div className="font-IRANYekanBold text-gray-500 mb-2">{t("filters.time.customTitle")}</div>


                    <div className="flex items-center gap-3">
                      {/* از تاریخ */}
                      <div className="flex-1">
                      <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">{t("filters.time.from")}</label>
                      {/* <DatePicker
                          show={showFromPicker}
                          position="center"
                          direction="rtl"
                          locale="fa"
                          defaultValue={fromDate || undefined}
                        inputClass={`w-full h-[38px] border border-gray-300 ${isFA? "font-IRANYekanMedium" : "font-TimesNewRoman"} rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]`}                          inputAttributes={{ placeholder: "از تاریخ" }}
                          onChange={(e) => {
                            const d = new Date(e.value);
                            setFromDate(d);
                            setShowFromPicker(false);
                            setShowToPicker(true);
                          }}
                        /> */}
                     <DatePicker
  show={showFromPicker}
  onChange={(dateObject) => {
    if (!dateObject) return;
    const d = dateObject?.toDate?.() || new Date(dateObject);
    setFromDate(d);
    setShowFromPicker(false);
    setShowToPicker(true);
  }}
  inputAttributes={{ placeholder: t("filters.time.from") }}
  inputClass={`w-full h-[38px] border border-gray-300 ${isFA? "font-IRANYekanMedium" : "font-TimesNewRoman"} rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]`}
/>

                      </div>

                      {/* تا تاریخ */}
                      <div className="flex-1">
                      <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">{t("filters.time.to")}</label>
                      {/* <DatePicker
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
                        /> */}

<DatePicker
  onChange={(dateObject) => {
    if (!dateObject) return;
    const d = dateObject?.toDate?.() || new Date(dateObject);
    setToDate(d);
    setShowToPicker(false);
  }}
  inputAttributes={{ placeholder: t("filters.time.to") }}
inputClass={`w-full h-[38px] border border-gray-300 ${isFA? "font-IRANYekanMedium" : "font-TimesNewRoman"} rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]`}/>

                      </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                      <button
                        onClick={applyCustomRange}
                        disabled={!fromDate || !toDate}
                        className="px-3 py-1.5 rounded-md text-sm bg-mainColor font-IRANYekanBold hover:bg-bronzs text-white disabled:opacity-50"
                      >
                      {t('filters.time.apply')}
                      </button>
                      <button
                        onClick={cancelCustomRange}
                        className="px-3 py-1.5 rounded-md text-sm bg-gray-200 font-IRANYekanBold text-gray-700"
                      >
                        {t('filters.time.cancel')}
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
      <div className="b1115:flex b1115:justify-between b1115:w-full b1115:items-center">
        <div className={`flex items-center b1115:justify-start ${isTextVisible ? "justify-between" : "justify-center"} my-5 b1115:my-3`}>
          <div className="flex items-center">
            <SourceIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
            {isTextVisible && <span className={`font-IRANYekanBold text-base text-black ${isFA? "mr-2" : "ml-2"}`}>
              {t('filters.sections.sources')}
              </span>}
          </div>
        </div>
        {isTextVisible && <SourcBox filters={filters} setFilters={setFilters} />}
      </div>

      <div className="b1115:flex b1115:justify-between b1115:w-full b1115:items-center">
        <div className={`flex items-center b1115:ml-0 b1115:justify-start ${isTextVisible ? "justify-between" : "justify-center"}  ${isTextVisible ? "mt-12" : "my-5"} mb-5 b1115:my-3`}>
          <div className="flex items-center">
            <EmotionIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
            {isTextVisible && <span className={`font-IRANYekanBold text-base text-black ${isFA? "mr-2" : "ml-2"}`}>
              {t('filters.sections.emotions')}
              </span>}
          </div>
        </div>
        {isTextVisible && <EmotionBox filters={filters} setFilters={setFilters} />}
      </div>

      <div className="b1115:flex b1115:justify-between b1115:w-full b1115:items-center b1115:min-w-[370px] b1115:md:min-w-[310px] md:flex-col md:items-start ">
        <div className={`flex items-center b1115:ml-0 b1115:justify-start md:w-full  ${isTextVisible ? "justify-between" : "justify-center"} ${isTextVisible ? "mt-12" : "my-5"} mb-5 b1115:my-3`}>
          <div className="flex items-center md:w-full md:justify-start">
            <InfluenceIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
            {isTextVisible && <span className={`font-IRANYekanBold text-base text-black ${isFA? "mr-2" : "ml-2"}`}>
              {t('filters.sections.influence')}
              </span>}
          </div>
        </div>
        {isTextVisible && <InfluenceBox filters={filters} setFilters={setFilters} />}
      </div>

      {/* <div className="b1115:flex b1115:justify-start b1115:items-center b1115:min-w-[248.5px] b1115:ml-8">
        <div className={`flex items-center b1115:ml-4 b1115:justify-start ${isTextVisible ? "justify-between" : "justify-center"} ${isTextVisible ? "mt-12" : "my-5"} mb-5 b1115:my-3`}>
          <div className="flex items-center">
            <LocationIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
            {isTextVisible && <span className="font-IRANYekanBold text-base text-black mr-2">موقعیت جغرافیایی</span>}
          </div>
        </div>
        {isTextVisible && (
          <div className="relative">
            <div
              className="border border-midGray rounded-[5px] w-full h-[35px]  font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
              onClick={toggleLocationDropDown}
            >
              <span className="text-midGray">{selectedLocation}</span>
              <FaCaretDown fill="#c1c1c1" />
            </div>

            {/* {isLocationDropDown && (
              <div className="absolute left-0 mt-0 w-full bg-white  rounded-md shadow-dropbox-shadow">
                <ul>
                  {["ایران", "فرانسه", "چین", "لهستان", "اسپانیا", "روسیه"].map((loc) => (
                    <li
                      key={loc}
                      onClick={() => handleLocationSelect(loc)}
                      className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                    >
                      {loc}
                    </li>
                  ))}
                </ul>
              </div>
            )} */}


      {/* تگ‌ها */}
      <div className="b1115:flex b1115:justify-between b1115:w-full  b1115:items-center b1115:mt-2">
        <div className={`flex items-center b1115:ml-3 b1115:justify-start ${isTextVisible ? "justify-between" : "justify-center"} ${isTextVisible ? "mt-12" : "my-5"} mb-5 b1115:my-3`}>
          <div className={`flex items-center ${isTextVisible ? "justify-between" : "justify-center"} w-full`}>
            <div className="flex b1115:ml-3">
              <TagsIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
              {isTextVisible && <span className={`font-IRANYekanBold text-base text-black ${isFA? "mr-2" : "ml-2"}`}>
                {t('filters.sections.tags')}
                </span>}
            </div>
            {/* {isTextVisible && (
              <div className="hover:cursor-pointer" onClick={toggleTagModal}>
                <SettingIcon />
              </div>
            )} */}
          </div>
        </div>

        {/* {isTextVisible && ( */}
        <div className="flex flex-wrap">
          {tagss?.map((item, index) => {
            const isSelected = (filters?.tags || []).includes(item);
            return (
              <div
                key={index}
                onClick={() => toggleTag(item)}
                role="button"
                aria-pressed={isSelected}
                className={
                  `flex ml-2 items-center justify-between py-1 px-2 mb-2 b1115:mb-1 min-w-[100px] h-[30px] rounded-full cursor-pointer transition-colors
           ${isSelected ? "bg-mainColor" : "bg-lightYellow"}`
                }
              >
                <span className={`font-IRANYekanMedium text-[12px] ${isSelected ? "text-white" : "text-mainColor"}`}>
                  {item}
                </span>

                {/* اگر بخوای ایکس حذف هم داشته باشی، این رو باز کن */}
                {/* <div
          onClick={(e) => { e.stopPropagation(); toggleTag(item); }}
          className={`hover:cursor-pointer h-[20px] w-[20px] mr-2 rounded-full flex items-center justify-center
                      ${isSelected ? "bg-white" : "bg-mainColor"}`}
        >
          <FaTimes className={`${isSelected ? "text-mainColor" : "text-white"}`} fontSize={12} />
        </div> */}
              </div>
            );
          })}
        </div>
        {/* )} */}
      </div>

      {/* مدال تگ‌ها */}
      {
        showTagModal && (
          <MainModal w={"40%"} title= {t('tags.manageTitle')} buttonName={t('tags.save')} setShowModal={setShowTagModal}>
            <InputWithIcon marginBlock="10px" placeholder={t('tags.searchPlaceholder')}icon={<FaSearch />} />

            <span className="font-IRANYekanBold text-base text-black">{t('tags.addNewTitle')}</span>
            <div className="flex items-center justify-between my-2">
              <InputWithIcon
                placeholder={t('tags.addNewPlaceholder')}
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
              />
              <button
                onClick={handleAddTag}
                className="bg-mainColor mr-2 w-[40px] h-[40px] hover:cursor-pointer rounded-lg shadow-smallyellow flex justify-center items-center"
              >
                <FaPlus fill="#fff" />
              </button>
            </div>

            <span className="font-IRANYekanBold text-base text-black">{t('tags.listTitle')}</span>
            <div className="max-h-[200px] overflow-y-auto">
              {tags.map((tag, index) => (
                <div key={index} className="my-2 bg-[#efefef] w-full rounded-md p-2 flex justify-between items-center">
                  {editTagIndex === index ? (
                    <div className="flex items-center justify-between">
                      <InputWithIcon
                        placeholder={t('tags.editPlaceholder')}
                        value={newTagText}
                        onChange={(e) => setNewTagText(e.target.value)}
                      />
                      <button onClick={handleSave} className="ml-2 bg-mainColor text-white px-2 py-1 rounded-md font-IRANYekanMedium mr-2 h-[40px]">
                      {t('tags.save')}
                      </button>
                    </div>
                  ) : (
                    <span className="text-sm font-IRANYekanMedium">{tag}</span>
                  )}

                  <div className="flex items-center justify-between">
                    {editTagIndex === index ? (
                      <span></span>
                    ) : (
                      <>
                        <div onClick={() => handleEdit(index)} className="w-[35px] h-[35px] bg-lightYellow rounded-full flex justify-center items-center hover:cursor-pointer">
                          <FaPen fill="#f7ba34" />
                        </div>
                        <div onClick={() => handleRemove(index)} className="w-[35px] h-[35px] bg-lightRed rounded-full flex justify-center items-center mr-2 hover:cursor-pointer">
                          <FaTrash fill="#ff0012" />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </MainModal>
        )
      }

      {/* مدال تأیید حذف */}
      {
        showConfirmModal && (
          <MainModal w={"10%"} title={t('modals.delete.title')} buttonName={null}>
            <p className="text-center text-black font-IRANYekanMedium my-4">
            {t('modals.delete.question')}
            </p>
            <div className="flex justify-center mt-4">
              <button onClick={confirmDelete} className="bg-redBg text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
              {t('modals.delete.confirm')}
              </button>
              <button onClick={cancelDelete} className="bg-gray-300 text-black px-4 py-2 rounded-md font-IRANYekanBold mx-2">
              {t('modals.delete.cancel')}
              </button>
            </div>
          </MainModal>
        )
      }
    </div >
  );
};

export default Filter;
