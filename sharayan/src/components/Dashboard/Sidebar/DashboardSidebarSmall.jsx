import { useLocation, Link } from "react-router-dom";
import WhiteLogo from "../../../assets/img/knowtifyWhite.png";
import CloseWhite from "../../../assets/icon/User/CloseWhite";
import ButtonMain from "../../General/ButtonMain";
import {
  UpIcon,
  ProjectIcon,
  MentionsIcon,
  AnalysisIcon,
  CompareIcon,
  PdfIcon,
  ExcelIcon,
  SettingIcon
} from "../../../assets/icon";
import Cookies from "universal-cookie";
import { FaChevronLeft } from "react-icons/fa";
import { useEffect, useState } from "react";
import { axiosReq } from "../../../commons/axiosReq";

const DashboardSidebarSmall = ({ setShowModal }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const cookies = new Cookies();
  const [projectName, setProjectName] = useState("");

  // همگام با دسکتاپ: گرفتن نام پروژه از state/localStorage/API
  useEffect(() => {
    const st = location.state?.project;
    if (st?.name) {
      setProjectName(st.name);
      try {
        localStorage.setItem("selectedProject", JSON.stringify(st));
      } catch { }
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem("selectedProject") || "null");
      if (saved?.name) {
        setProjectName(saved.name);
        return;
      }
      if (saved?.id) {
        axiosReq(`alert/${saved.id}`, "get")
          .then((res) => {
            const name = res?.data?.name || res?.data?.title;
            if (name) {
              setProjectName(name);
              try {
                localStorage.setItem(
                  "selectedProject",
                  JSON.stringify({ id: saved.id, name })
                );
              } catch { }
            }
          })
          .catch(() => { });
      }
    } catch { }
  }, [location.key]);

  // بستن مودال روی کلیک پس‌زمینه
  const handleBackdropClick = () => setShowModal(false);
  const stop = (e) => e.stopPropagation();

  // بسته‌شدن منو بعد از ناوبری
  const closeAnd = (to) => ({
    to,
    onClick: () => setShowModal(false),
    className:
      "relative flex items-center my-[10px] pr-6 py-4"
  });

  return (
    <>
      <div
        className="justify-start items-start bg-darkGray bg-opacity-65 flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none"
        onClick={handleBackdropClick}
      >
        <div className="bg-secondColor w-[290px] min-h-[100vh] h-auto" onClick={stop}>
          {/* Header */}
          <div className="flex items-center justify-between p-4">
            <img src={WhiteLogo} className="w-[150px]" alt="" />
            <div className="w-[85px] h-[65px] flex flex-col items-end justify-between">
              <button onClick={() => setShowModal(false)}>
                <CloseWhite />
              </button>
              <div className="h-[30px] w-[75px]">
                <ButtonMain text="14">
                  <div className="flex items-center justify-center">
                    <UpIcon />
                    <p className="text-[16px]">ارتقا</p>
                  </div>
                </ButtonMain>
              </div>
            </div>
          </div>

          {/* منو اصلی */}
          <ul className="mt-20">
            {/* آیتم پروژه (بدون لینک) مثل دسکتاپ */}
            <li>
              <div className="relative flex items-center my-[10px] pr-6 py-4">
                {isActive("/dashboard/projects") && (
                  <span
                    className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                    style={{ content: "''" }}
                  ></span>
                )}
                <ProjectIcon fill="#fff" width="25px" height="25px" />
                <span className="text-white font-IRANYekanMedium mr-4 block">
                  {projectName || "نام پروژه"}
                </span>
              </div>
            </li>

            {/* منشن‌ها */}
            <li>
              <Link {...closeAnd("/dashboard/mentions")}>
                {isActive("/dashboard/mentions") && (
                  <span
                    className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                    style={{ content: "''" }}
                  ></span>
                )}
                <MentionsIcon fill="#fff" width="25px" height="25px" />
                <span className="text-white font-IRANYekanMedium mr-4 block">
                  منشن‌ها
                </span>
              </Link>
            </li>

            {/* آنالیزها */}
            <li>
              <Link {...closeAnd("/dashboard/analysis")}>
                {isActive("/dashboard/analysis") && (
                  <span
                    className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                    style={{ content: "''" }}
                  ></span>
                )}
                <AnalysisIcon fill="#fff" width="25px" height="25px" />
                <span className="text-white font-IRANYekanMedium mr-4 block">
                  آنالیزها
                </span>
              </Link>
            </li>

            {/* مقایسه */}
            <li>
              <Link {...closeAnd("/dashboard/compare")}>
                {isActive("/dashboard/compare") && (
                  <span
                    className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                    style={{ content: "''" }}
                  ></span>
                )}
                <CompareIcon fill="#fff" width="25px" height="25px" />
                <span className="text-white font-IRANYekanMedium mr-4 block">
                  مقایسه
                </span>
              </Link>
            </li>

            {/* تنظیمات پروژه */}
            <li>
              <Link {...closeAnd("/dashboard/projectSetting")}>
                {isActive("/dashboard/projectSetting") && (
                  <span
                    className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                    style={{ content: "''" }}
                  ></span>
                )}
                <SettingIcon fill="#fff" width="25px" height="25px" />
                <span className="text-white font-IRANYekanMedium mr-4 block">
                  تنظیمات پروژه
                </span>
              </Link>
            </li>
          </ul>

          <hr className="border-b border-b-borderGray mb-4" />

          {/* گزارش‌ها */}
          <span className="text-white font-IRANYekanBold mt-4 mx-4 block">
            گزارش‌ها
          </span>
          <ul>
            {/* گزارش PDF */}
            <li>
              <Link {...closeAnd("/dashboard/pdf")}>
                {isActive("/dashboard/pdf") && (
                  <span
                    className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                    style={{ content: "''" }}
                  ></span>
                )}
                <PdfIcon fill="#fff" width="25px" height="25px" />
                <span className="text-white font-IRANYekanMedium mr-4 block">
                  گزارش با فرمت PDF
                </span>
              </Link>
            </li>

            {/* گزارش Excel */}
            <li>
              <Link {...closeAnd("/dashboard/excel")}>
                {isActive("/dashboard/excel") && (
                  <span
                    className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                    style={{ content: "''" }}
                  ></span>
                )}
                <ExcelIcon fill="#fff" width="25px" height="25px" />
                <span className="text-white font-IRANYekanMedium mr-4 block">
                  گزارش با فرمت Excel
                </span>
              </Link>
            </li>
          </ul>

          <hr className="border-b border-b-borderGray mb-4" />

          {/* بازگشت به لیست پروژه‌ها (مثل دسکتاپ) */}
          <div className="flex justify-between items-center px-4 pb-6">
            <Link
              to={"/dashboard/projects"}
              onClick={() => setShowModal(false)}
              className="font-IRANYekanBold text-mainColor"
            >
              بازگشت به لیست پروژه ها
            </Link>
            <FaChevronLeft className="text-mainColor" />
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardSidebarSmall;
