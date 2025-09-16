import { CompareIcon, TimeIcon } from "../../assets/icon";
import { useState, useEffect } from "react";
import { FaCaretDown } from "react-icons/fa";
import DatePicker from "react-multi-date-picker"
import {
  CompareEmotions,
  CompareMentions,
  CompareGender,
  CompareAge,
  CompareWriter,
  SourceBox,
  Emotions,
  Mentions,
  Writer,
} from "../../components/Dashboard";
// import CompareAge2 from "../../components/Dashboard/Compare/CompareAge2";
// import CompareEmotions2 from "../../components/Dashboard/Compare/CompareEmotions2";
// import CompareMentions2 from "../../components/Dashboard/Compare/CompareMentions2";
// import CompareGender2 from "../../components/Dashboard/Compare/CompareGender2";
// import CompareWriter2 from "../../components/Dashboard/Compare/CompareWriter2";
import { ButtonMain } from "../../components";
import { useNavigate } from "react-router-dom";
import Gif from "../../assets/img/robot.gif";
import { Link } from "react-router-dom";
import { axiosReq } from "../../commons/axiosReq";
import Cookies from "universal-cookie";
import { useTranslation } from "react-i18next";
const Compare = ({
  props,
  isSecondaryProject: isSecondaryProjectProp, // دیگه پیش‌فرض نذار
  projects: projectsProp = [],
  onSelectSecondaryProject,
}) => {
  const { t, i18n } = useTranslation("compare");
  const isFA = (i18n.language || "fa").startsWith("fa"); // ⬅️ برای راست‌چین
  const dir = isFA ? "rtl" : "ltr";
  const [isSecondaryProjectDev, setIsSecondaryProjectDev] = useState(false);
  const [data, setData] = useState([]);

  const [isTextVisible, setIsTextVisible] = useState(true);
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState(t("ranges.last30"));
  const [isLocationDropDown, setIsLocationDropDown] = useState(false);

  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const [fromDate, setFromDate] = useState(null); // Date | null
  const [toDate, setToDate] = useState(null);     // Date | null
  const [showFromPicker, setShowFromPicker] = useState(false);

  const [showToPicker, setShowToPicker] = useState(false);


  const [selectedProject, setSelectedProject] = useState();
  const cookies = new Cookies();
  const projectName = cookies.get("projectName");

  const [filters, setFilters] = useState({
    started_at: "",
    finished_at: "",
    sources: [],
    sentiment: [],
    tags: [],
    author_score_min: 0,
    author_score_max: 0,
    sort: ""
  });

  const [stDate, setStDate] = useState("");
  const [enDate, setEnDate] = useState("");

  useEffect(() => {
    if (filters.started_at && filters.finished_at) {
      console.log(filters.started_at);

      setStDate(filters.started_at + " " + "00:00:00.000");
      setEnDate(filters.finished_at + " " + "23:59:59.000");
    }
  }, [filters.started_at, filters.finished_at]);


  const fetchAlerts = async () => {
    try {
      const res = await axiosReq("alerts", "get");
      if (res?.status === 200 && Array.isArray(res.data)) {
        console.log('nmnmn');
        console.log(res);
        const parsedData = res.data;

        setData(parsedData);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);
  const projects = projectsProp.length
    ? projectsProp
    : [
      { id: "p1", name: "پروژه تست ۱" },
      { id: "p2", name: "پروژه تست ۲" },
    ];

  // اگر پراپ نیومد، از dev state استفاده کن
  const isSecondaryProject = typeof isSecondaryProjectProp === "boolean"
    ? isSecondaryProjectProp
    : isSecondaryProjectDev;


  // انتخاب پروژه برای مقایسه
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const navigate = useNavigate();

  const handleAddClick = () => {
    navigate("/setUpProject");
  };



  const toggleTimeDropdown = () => {
    setIsTimeDropdownOpen(!isTimeDropdownOpen);
  };

  const handlePickProject = () => {
    if (!selectedProjectId) return;
    if (typeof onSelectSecondaryProject === "function") {
      onSelectSecondaryProject(selectedProjectId);
    } else {
      // پیش‌فرض: ناوبری به صفحه مقایسه با پارامتر پروژه دوم
      navigate(`/compare?secondaryId=${encodeURIComponent(selectedProjectId)}`);
    }
  };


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

  // ست‌کردن روی فیلتر والد
  const applyRangeToFilter = (start, end) => {
    console.log(444)
    console.log(start)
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

    let s = fromDate;
    let e = toDate;

    if (s > e) [s, e] = [e, s];

    setSelectedTimeRange(`${s} تا ${e}`);
    applyRangeToFilter(s, e);

    setIsTimeDropdownOpen(false);
    setIsCustomOpen(false);
    setShowFromPicker(false);
    setShowToPicker(false);
  };


  // بازه‌های از پیش تعریف‌شده
  const getPredefinedRange = (key) => {
    const now = new Date();
    switch (key) {
      case "today":      return { start: startOfDay(now), end: endOfDay(now) };
      case "yesterday":  { const y = new Date(now); y.setDate(y.getDate()-1); return { start: startOfDay(y), end: endOfDay(y) }; }
      case "last7":      { const s = new Date(now); s.setDate(s.getDate()-6); return { start: startOfDay(s), end: endOfDay(now) }; }
      case "last30":     { const s = new Date(now); s.setDate(s.getDate()-29); return { start: startOfDay(s), end: endOfDay(now) }; }
      default: return null;
    }
  };
  useEffect(() => {
    const range = getPredefinedRange("last30");
    if (range) {
      applyRangeToFilter(range.start, range.end);
      setSelectedTimeRange(t("ranges.last30"));
    }
  }, []);

  // انتخاب بازه آماده/دلخواه
  const handleTimeRangeSelect = (key) => {
    if (key !== "custom") {
      setSelectedTimeRange(t(`ranges.${key}`));
      setIsCustomOpen(false); setShowFromPicker(false); setShowToPicker(false); setIsTimeDropdownOpen(false);
      const range = getPredefinedRange(key);
      if (range) applyRangeToFilter(range.start, range.end);
      return;
    }
    setIsCustomOpen(true);
    setIsTimeDropdownOpen(true);
    setShowFromPicker(true);
  };

  const cancelCustomRange = () => {
    setIsCustomOpen(false);
    setShowFromPicker(false);
    setShowToPicker(false);
  };

  // ریست فیلترها (دکمه «حذف فیلترها»)
  const clearFilters = () => {
    setSelectedTimeRange("7 روز گذشته");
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

  const handleChange = (e) => {
    const value = e.target.value;
    setSelectedProjectId(value);


  };

  return (
    <div className="py-[20px] px-[40px] sm:px-[8px]">
      <div className="flex md:flex-col md:items-start justify-between items-center mb-2">
        <div className="flex md:mb-6 items-center">
          <CompareIcon fill="#2E3F59" width="30px" height="30px" />
          <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"}`}>
         {t('title')}
          </span>
          <span className="font-IRANYekanExtra text-mainColor text-[15px] mr-[10px]">
            {/* مسعود پزشکیان */}
          </span>
          <span className="font-IRANYekanExtra text-secondColor mx-2"></span>
          <span className="font-IRANYekanExtra text-mainColor text-[15px]">
            {/* سعید جلیلی */}
          </span>
        </div>
        <div className={`flex items-center b1115:justify-start b1115:ml-8 ${isTextVisible ? "justify-between" : "justify-center"}  `}>
          <div className="flex items-center b1115:ml-4 ml-2">
            <TimeIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
            {isTextVisible && (
              <span className={`font-IRANYekanBold text-base text-black ${isFA? "mr-2" : "mx-2"}`}>
                {t('pick.label')}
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
                <span className={`${isFA? "font-IRANYekanMedium" : "font-TimesNewRoman"}text-midGray `}>{selectedTimeRange}</span>
                <FaCaretDown fill="#c1c1c1" />
              </div>

              {/* لیست بازه‌ها */}
              {isTimeDropdownOpen && (
                <div className="absolute left-0 mt-0 w-[220px] bg-white rounded-md shadow-dropbox-shadow z-50">
                  <ul className="max-h-[240px] overflow-auto">
                    <li onClick={() => handleTimeRangeSelect("today")} className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t('ranges.today')}</li>
                    <li onClick={() => handleTimeRangeSelect("yesterday")} className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t('ranges.yesterday')}</li>
                    <li onClick={() => handleTimeRangeSelect("last7")} className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t('ranges.last7')}</li>
                    <li onClick={() => handleTimeRangeSelect("last30")} className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{t('ranges.last30')}</li>
                    {/* <li onClick={() => handleTimeRangeSelect("سال گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">سال گذشته</li> */}

                    {/* گزینه‌ی بازه دلخواه */}
                    <li
                      onClick={() => handleTimeRangeSelect("custom")}
                      className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium ${isCustomOpen ? "bg-gray-50" : ""} ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}
                    >
                      {t('ranges.custom')}
                    </li>
                  </ul>

                  {/* ساب‌منو: باکس سفید سمت راست دراپ‌دان */}
                  {isCustomOpen && (
                    <div className="absolute top-0 left-[calc(100%+8px)] w-[360px] bg-white rounded-md shadow-xl z-50 p-4">
                      {/* فلش کوچیک */}
                      <div className="absolute top-3 -left-2 w-0 h-0 border-y-[8px] border-y-transparent border-r-[8px] border-r-white drop-shadow" />

                      <div className="font-IRANYekanBold text-gray-500 mb-2">{t('custom.title')}</div>

                      <div className="flex items-center gap-3">
                        {/* از تاریخ */}
                        <div className="flex-1">
                          <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">{t('custom.from')}</label>
                          {/* <DatePicker
                            show={showFromPicker}
                            position="center"
                            direction="rtl"
                            locale="fa"
                            defaultValue={fromDate || undefined}
                          inputClass={`w-full h-[38px] border border-gray-300 ${isFA? "font-IRANYekanMedium" : "font-TimesNewRoman"} rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]`}                            inputAttributes={{ placeholder: "از تاریخ" }}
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
                              const formatted = dateObject.format("YYYY-MM-DD");
                              setFromDate(formatted); // ← اینو مستقیم برای API بفرست
                              setShowFromPicker(false);
                              setShowToPicker(true);
                            }}

                            inputAttributes={{ placeholder:t('custom.from') }}
                          inputClass={`w-full h-[38px] border border-gray-300 ${isFA? "font-IRANYekanMedium" : "font-TimesNewRoman"} rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]`}                          />
                        </div>

                        {/* تا تاریخ */}
                        <div className="flex-1">
                          <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">{t('custom.to')}</label>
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
                              const formatted = dateObject.format("YYYY-MM-DD");
                              setToDate(formatted);
                              setShowToPicker(false);
                            }}

                            inputAttributes={{ placeholder:t('custom.to')}}
                          inputClass={`w-full h-[38px] border border-gray-300 ${isFA? "font-IRANYekanMedium" : "font-TimesNewRoman"} rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]`}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 mt-4">
                        <button
                          onClick={applyCustomRange}
                          disabled={!fromDate || !toDate}
                          className="px-3 py-1.5 rounded-md text-sm bg-mainColor font-IRANYekanBold hover:bg-bronzs text-white disabled:opacity-50"
                        >
                          {t('custom.apply')}
                        </button>
                        <button
                          onClick={cancelCustomRange}
                          className="px-3 py-1.5 rounded-md text-sm bg-gray-200 font-IRANYekanBold text-gray-700"
                        >
                          {t('custom.cancel')}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="bg-lightYellow border-r-[5px] mb-4 items-center border-mainColor rounded-xl w-full px-[15px] h-[70px] flex flex-wrap justify-between">
        <div className="flex items-center w-[80%]">
          <img src={Gif} alt="" className="w-[60px]" />
          <p className="font-IRANYekanBold text-[14px] text-secondColor">
            {t('banner.helper')}
          </p>
        </div>
        <div className="w-[90px] h-[40px]">
          <ButtonMain btFunction={() => navigate("/dashboard/chatbotCompare", { state: { ids: selectedProjectId } })}>
            <p >
            {t('banner.cta')}
            </p>
          </ButtonMain>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-5">
        <div className="col-span-1">
          <div className="bg-white rounded-xl p-[15px] my-[10px] flex justify-center items-center"><p className="text-[20px] text-secondColor font-IRANYekanBold">{projectName}</p></div>
          <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
            <div className="border xs:border-0 border-midGray rounded-md">
              {/* <CompareEmotions /> */}

              <Emotions stDate={stDate} enDate={enDate} timeRange={selectedTimeRange} />

            </div>
          </div>
          <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
            <div className="border border-midGray xs:border-0 rounded-md">
              <Mentions stDate={stDate} enDate={enDate} timeRange={selectedTimeRange} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-[20px] my-[10px]">
            <div className="border border-midGray rounded-md">
              {/* <SourceBox /> */}
              <SourceBox stDate={stDate} enDate={enDate} timeRange={selectedTimeRange} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-[20px] my-[10px]">
            <div className="border border-midGray rounded-md">
              <Writer stDate={stDate} enDate={enDate} timeRange={selectedTimeRange} />
            </div>
          </div>
        </div>

        {/* ستون چپ – فقط این بخش را جایگزین کن */}
        {
          projects.length === 0 ? (
            // حالت 1: هیچ پروژه دومی نداریم
            <div className="bg-white rounded-xl p-[20px] text-center min-h-[446px] flex flex-col justify-start">
              <p className="text-secondColor text-[16px] font-IRANYekanBold mb-4">
              {t('empty.noProjectsTitle')}
                <br />
                {t('empty.noProjectsDesc')}
              </p>
              <div className="w-[140px] h-[40px] mx-auto">
                <ButtonMain btFunction={handleAddClick}>{t('actions.createProject')}</ButtonMain>
              </div>
            </div>
          ) : !isSecondaryProject ? (
            // حالت 2: پروژه‌ها هستند ولی هنوز انتخاب نشده → دراپ‌داون انتخاب
            <div className="bg-white rounded-xl p-[20px] min-h-[446px] flex flex-col justify-start">
              <h3 className="text-[16px] text-secondColor font-IRANYekanBold mb-4 text-center">
              {t('select.label')}
              </h3>

              <div className="max-w-[360px] w-full mx-auto">


                <div className="relative">
                  <select
                    id="secondary-project-left"
                    value={selectedProjectId}
                    onChange={handleChange}
                    className="w-full h-[42px] border border-midGray rounded-[8px] px-3 text-[13px] font-IRANYekanMedium focus:outline-none focus:ring-2 focus:ring-mainColor bg-white"
                  >
                    <option value="" disabled>{t('select.placeholder')}</option>
                    {data?.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                  {/* <FaCaretDown className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" /> */}
                </div>

                <div className="mt-4 w-[140px] h-[40px]">
                  <ButtonMain
                    btFunction={() => {
                      console.log(555);
                      const sep = data.filter(
                        (item) => item.id == selectedProjectId
                      );
                      console.log('sep');
                      console.log(sep);
                      setSelectedProject(sep);
                      if (!selectedProjectId) return;
                      if (typeof onSelectSecondaryProject === "function") {

                        onSelectSecondaryProject(selectedProjectId);


                      } else {
                        setIsSecondaryProjectDev(true); // فقط برای تست محلی
                      }
                    }}
                    disabled={!selectedProjectId}
                  >
                    {t('actions.startCompare')}
                  </ButtonMain>

                </div>
              </div>
            </div>
          ) : (
            // حالت 3: پروژه دوم انتخاب شده → چارت‌های ستون چپ (بدون تغییر)
            <div className="col-span-1">
              <div className="bg-white rounded-xl p-[15px] my-[10px] flex justify-center items-center"><p className="text-[20px] text-secondColor font-IRANYekanBold">{selectedProject ? selectedProject[0].name : "Not Found"}</p></div>
              <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
                <div className="border xs:border-0 border-midGray rounded-md">
                  <Emotions id={selectedProjectId} stDate={stDate} enDate={enDate} timeRange={selectedTimeRange} />
                </div>
              </div>
              <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
                <div className="border border-midGray xs:border-0 rounded-md">
                  <Mentions id={selectedProjectId} stDate={stDate} enDate={enDate} timeRange={selectedTimeRange} />
                </div>
              </div>
              <div className="bg-white rounded-xl p-[20px] my-[10px]">
                <div className="border border-midGray rounded-md">
                  <SourceBox id={selectedProjectId} stDate={stDate} enDate={enDate} timeRange={selectedTimeRange} />
                </div>
              </div>

              <div className="bg-white rounded-xl p-[20px] my-[10px]">
                <div className="border border-midGray rounded-md">
                  <Writer id={selectedProjectId} stDate={stDate} enDate={enDate} timeRange={selectedTimeRange} />
                </div>
              </div>
            </div>
          )
        }

      </div>
    </div>
  );
};

export default Compare;

