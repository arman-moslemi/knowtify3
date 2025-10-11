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
import MainModal from "../../components/General/MainModal"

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
import DateRangePicker from "../../components/Dashboard/All/DateRangePicker";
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
  const cookies = new Cookies();
  const [isTextVisible, setIsTextVisible] = useState(true);
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState(t("ranges.last30"));
  const [isLocationDropDown, setIsLocationDropDown] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [analisModal, setAnalisModal] = useState(false);
  const [compText, setCompText] = useState();
  const [des, setDes] = useState();

  const detailModalFunction = async () => {
    try {
      setCompText("")
      setAnalisModal(false)
      setShowDetailModal(true);
      const res = await axiosReq("alert/recommend-competitor/" + cookies.get("projectId"), "post", { description: des });
      if (res?.status === 200) {

        const parsedData = res.data?.recommendation;
        setCompText(parsedData)

      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  }
  const analisModalFunction = async () => {

    setAnalisModal(false);

  }
  const [selectedProject, setSelectedProject] = useState();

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




  // بازه‌های از پیش تعریف‌شده
  const getPredefinedRange = (key) => {
    const now = new Date();
    switch (key) {
      case "today": return { start: startOfDay(now), end: endOfDay(now) };
      case "yesterday": { const y = new Date(now); y.setDate(y.getDate() - 1); return { start: startOfDay(y), end: endOfDay(y) }; }
      case "last7": { const s = new Date(now); s.setDate(s.getDate() - 6); return { start: startOfDay(s), end: endOfDay(now) }; }
      case "last30": { const s = new Date(now); s.setDate(s.getDate() - 29); return { start: startOfDay(s), end: endOfDay(now) }; }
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



  const handleChange = (e) => {
    const value = e.target.value;
    setSelectedProjectId(value);


  };

  return (
    <div className="py-[20px] px-[40px] sm:px-[8px]">
      <div className="flex md:flex-col md:items-start justify-between items-center mb-2 flex-wrap">
        <div className="flex md:mb-6 items-center">
          <CompareIcon fill="#2E3F59" width="30px" height="30px" />
          <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"}`}>
            {t('title')}
          </span>
          <span className="font-IRANYekanExtra text-mainColor text-[15px] mr-[10px]">
          </span>
          <span className="font-IRANYekanExtra text-secondColor mx-2"></span>
          <span className="font-IRANYekanExtra text-mainColor text-[15px]">
          </span>
        </div>
        <div className="flex flex-wrap">
          <div className={`flex items-center b1115:justify-start b1115:ml-8 ${isTextVisible ? "justify-between" : "justify-center"}  `}>
            <DateRangePicker
              filters={filters}
              setFilters={setFilters}
              defaultRange="last30"
              onLabelChange={setSelectedTimeRange}
              timeRange={selectedTimeRange}
            />
          </div>
          <div className="w-[160px] mx-4 h-[40px] xs:ml-auto xs:mt-2">
            <ButtonMain btFunction={() => setAnalisModal(true)}>
              <p >
                {t('banner.competitor')}
              </p>
            </ButtonMain>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center md:flex-col md:justify-center">
        <div className="bg-lightYellow border-r-[5px] mb-4 mt-4 md:block md:h-auto md:text-center items-center border-mainColor rounded-xl w-[100%] px-[15px] h-[70px] flex flex-wrap justify-between">
          <div className="flex items-center w-[80%] md:block md:w-full">
            <img src={Gif} alt="" className="w-[60px] md:block md:mx-auto" />
            <p className="font-IRANYekanBold text-[14px] text-secondColor">
              {t('banner.helper')}
            </p>
          </div>
          <div className="w-[90px] h-[40px] md:mx-auto md:my-2">
            <ButtonMain btFunction={() => navigate("/dashboard/chatbotCompare", { state: { ids: selectedProjectId } })}>
              <p >
                {t('banner.cta')}
              </p>
            </ButtonMain>
          </div>

        </div>

      </div>
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-5">
        <div className="col-span-1">
          <div className="bg-white rounded-xl p-[15px] mb-[10px] flex justify-center items-center"><p className="text-[20px] text-secondColor font-IRANYekanBold">{projectName}</p></div>
          <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
            <div className="border xs:border-0 border-midGray rounded-md">
              {/* <CompareEmotions /> */}

              <Emotions
                stDate={stDate}
                enDate={enDate}
                timeRange={selectedTimeRange}
                onLabelChange={setSelectedTimeRange}
              />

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
      {
        showDetailModal ?
          <MainModal w={'40%'} title={""} setShowModal={setShowDetailModal} modalFunction={detailModalFunction}><p className={`${isFA ? "font-IRANYekanMedium" : "font-EnglishFont"} text-[14px] border-t-[1px] border-borderGray text-justify leading-7 mb-2 pt-4 mt-3`}>{compText}</p></MainModal>
          :
          null
      }
      {
        analisModal ?
          <MainModal w={'40%'} title={""} buttonName={null} setShowModal={setAnalisModal} modalFunction={analisModalFunction}>




          <p className={`mt-2 ${isFA ? "font-IRANYekanMedium" : "font-EnglishFont"}`}>
          {t('modal.placeholder')}
          </p>


            <textarea
              type="text"
              onChange={(e) => setDes(e.target.value)}
              // onKeyDown={handleKeyDown}
              placeholder=""
              className="font-IRANYekanMedium w-full h-[100px] mt-7 flex-1 border border-borderGray2 rounded-lg p-2 text-[15px] focus:outline-none focus:ring-1 focus:ring-midGray"
            />
            <div className="flex justify-center mt-4">
              <button
                onClick={detailModalFunction}
                className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
              >
                {t('modal.start')}
              </button>
              <button
                onClick={() => setAnalisModal(false)}
                className="bg-gray-300 text-black px-4 py-2 rounded-md font-IRANYekanBold mx-2"
              >
                {t('custom.cancel')}
              </button>
            </div>
          </MainModal>
          :
          null
      }
    </div>
  );
};

export default Compare;

