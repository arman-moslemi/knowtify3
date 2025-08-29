import { CompareIcon } from "../../assets/icon";
import { useState, useEffect } from "react";
import { FaCaretDown } from "react-icons/fa";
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

const Compare = ({
  props,
  isSecondaryProject: isSecondaryProjectProp, // دیگه پیش‌فرض نذار
  projects: projectsProp = [],
  onSelectSecondaryProject,
}) => {
  const [isSecondaryProjectDev, setIsSecondaryProjectDev] = useState(false);
  const [data, setData] = useState([]);

  const fetchAlerts = async () => {
    try {
      const res = await axiosReq("alerts", "get");
      if (res?.status === 200 && Array.isArray(res.data)) {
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
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState("7 روز گذشته");

  // انتخاب پروژه برای مقایسه
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const navigate = useNavigate();

  const handleAddClick = () => {
    navigate("/setUpProject");
  };

  const handleTimeRangeSelect = (timeRange) => {
    setSelectedTimeRange(timeRange);
    setIsTimeDropdownOpen(false);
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

  return (
    <div className="py-[20px] px-[40px] sm:px-[8px]">
      <div className="flex md:flex-col md:items-start justify-between items-center mb-2">
        <div className="flex md:mb-6 items-center">
          <CompareIcon fill="#2E3F59" width="30px" height="30px" />
          <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
            مقایسه
          </span>
          <span className="font-IRANYekanExtra text-mainColor text-[15px] mr-[10px]">
            {/* مسعود پزشکیان */}
          </span>
          <span className="font-IRANYekanExtra text-secondColor mx-2"></span>
          <span className="font-IRANYekanExtra text-mainColor text-[15px]">
            {/* سعید جلیلی */}
          </span>
        </div>
        <div className="flex items-center">
          <span className="font-IRANYekanBold text-[15px] text-black mr-2">
            انتخاب بازه زمانی
          </span>
          <div className="relative mr-2">
            <div
              className="border border-midGray rounded-[5px] bg-white w-[125px] h-[35px] font-IRANYekanMedium text-[#000] px-[10px] flex items-center justify-between cursor-pointer"
              onClick={toggleTimeDropdown}
            >
              <span className="text-[#2e3f59] text-[12px]">
                {selectedTimeRange}
              </span>
              <FaCaretDown fill="#2e3f59" />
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
      <div className="bg-lightYellow border-r-[5px] mb-4 items-center border-mainColor rounded-xl w-full px-[15px] h-[70px] flex flex-wrap justify-between">
        <div className="flex items-center w-[80%]">
          <img src={Gif} alt="" className="w-[60px]" />
          <p className="font-IRANYekanBold text-[14px] text-secondColor">
            دستیار هوشمند ما اینجاست تا در مقایسه به شما کمک کند.ابتدا پروژه دوم جهت مقایسه را انتخاب کنید!
          </p>
        </div>
        <div className="w-[90px] h-[40px]">
          <ButtonMain btFunction={() => navigate("/dashboard/chatbotCompare", { state: { ids: selectedProjectId } })}>
            <p >شروع !</p>
          </ButtonMain>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-5">
        <div className="col-span-1">
          <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
            <div className="border xs:border-0 border-midGray rounded-md">
              {/* <CompareEmotions /> */}
              <Emotions />
            </div>
          </div>
          <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
            <div className="border border-midGray xs:border-0 rounded-md">
              <Mentions />
            </div>
          </div>

          <div className="bg-white rounded-xl p-[20px] my-[10px]">
            <div className="border border-midGray rounded-md">
              {/* <SourceBox /> */}
              <SourceBox />
            </div>
          </div>
          <div className="bg-white rounded-xl p-[20px] my-[10px]">
            <div className="border border-midGray rounded-md">
              <Writer />
            </div>
          </div>
        </div>

        {/* ستون چپ – فقط این بخش را جایگزین کن */}
        {
          projects.length === 0 ? (
            // حالت 1: هیچ پروژه دومی نداریم
            <div className="bg-white rounded-xl p-[20px] text-center min-h-[446px] flex flex-col justify-start">
              <p className="text-secondColor text-[16px] font-IRANYekanBold mb-4">
                برای مقایسه نیاز به تعریف یک پروژه‌ی دیگر دارید.
                <br />
                لطفاً یک پروژه جدید ایجاد کنید.
              </p>
              <div className="w-[140px] h-[40px] mx-auto">
                <ButtonMain btFunction={handleAddClick}>تعریف پروژه</ButtonMain>
              </div>
            </div>
          ) : !isSecondaryProject ? (
            // حالت 2: پروژه‌ها هستند ولی هنوز انتخاب نشده → دراپ‌داون انتخاب
            <div className="bg-white rounded-xl p-[20px] min-h-[446px] flex flex-col justify-start">
              <h3 className="text-[16px] text-secondColor font-IRANYekanBold mb-4 text-center">
                از بین پروژه‌های زیر یکی را برای مقایسه انتخاب کنید
              </h3>

              <div className="max-w-[360px] w-full mx-auto">


                <div className="relative">
                  <select
                    id="secondary-project-left"
                    value={selectedProjectId}
                    onChange={(e) => setSelectedProjectId(e.target.value)}
                    className="w-full h-[42px] border border-midGray rounded-[8px] px-3 text-[13px] font-IRANYekanMedium focus:outline-none focus:ring-2 focus:ring-mainColor bg-white"
                  >
                    <option value="" disabled>یک پروژه را انتخاب کنید...</option>
                    {data?.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                  <FaCaretDown className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <div className="mt-4 w-[140px] h-[40px]">
                  <ButtonMain
                    btFunction={() => {
                      if (!selectedProjectId) return;
                      if (typeof onSelectSecondaryProject === "function") {
                        onSelectSecondaryProject(selectedProjectId);
                      } else {
                        setIsSecondaryProjectDev(true); // فقط برای تست محلی
                      }
                    }}
                    disabled={!selectedProjectId}
                  >
                    شروع مقایسه
                  </ButtonMain>

                </div>
              </div>
            </div>
          ) : (
            // حالت 3: پروژه دوم انتخاب شده → چارت‌های ستون چپ (بدون تغییر)
            <div className="col-span-1">
              <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
                <div className="border xs:border-0 border-midGray rounded-md">
                  <Emotions id={selectedProjectId} />
                </div>
              </div>
              <div className="bg-white rounded-xl p-[20px] xs:px-0 my-[10px]">
                <div className="border border-midGray xs:border-0 rounded-md">
                  <Mentions id={selectedProjectId} />
                </div>
              </div>
              <div className="bg-white rounded-xl p-[20px] my-[10px]">
                <div className="border border-midGray rounded-md">
                  <SourceBox id={selectedProjectId} />
                </div>
              </div>

              <div className="bg-white rounded-xl p-[20px] my-[10px]">
                <div className="border border-midGray rounded-md">
                  <Writer id={selectedProjectId} />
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
