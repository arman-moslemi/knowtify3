import { ProjectIcon } from "../../../assets/icon";
import { ButtonMain, MainModal } from "../../../components";
import { FaEye, FaTrash, FaCog, FaRobot } from "react-icons/fa";
import { useState, useEffect } from "react";
import { axiosReq } from "../../../commons/axiosReq";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import { useTranslation } from "react-i18next";
const ProjectsList = () => {
  const { t, i18n } = useTranslation("dashboardProjectList");
  const isFA = (i18n.language || "fa").startsWith("fa"); // ⬅️ برای راست‌چین
  const dir = isFA ? "rtl" : "ltr";
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [tableData, setTableData] = useState([]);
  const cookies = new Cookies();

  // Fetch alerts from API and build full table rows (including action column)
  const fetchAlerts = async () => {
    try {
      const res = await axiosReq("alerts", "get");
      if (res?.status === 200 && Array.isArray(res.data)) {
        const parsedData = res.data.map((item, idx) => ({
          id: item.id, // Add ID here for deletion
          listNumber: (idx + 1).toString(),
          projectName: item.name,
          keyWord: item["required-keywords"]?.join("، ") || "-",
          action: (
            <div className="flex items-center justify-center">
              <div
                className="w-[40px] h-[40px] rounded-full flex items-center justify-center align-middle bg-eyeBg mx-1 hover:cursor-pointer"
                onClick={() => {
                  selectProject({ id: item.id, name: item.name });
                  navigate("../mentions", { state: { from: "projects", project: { id: item.id, name: item.name } } });
                }}
              >
                <FaEye fill="#27debf" fontSize={20} />
              </div>
              <div
                className="w-[40px] h-[40px] rounded-full flex items-center justify-center align-middle bg-cogBg mx-1 hover:cursor-pointer"
                onClick={() => {
                  selectProject({ id: item.id, name: item.name });
                  navigate("../projectSetting", { state: { id: item.id, project: { id: item.id, name: item.name } } });
                }}
              >
                <FaCog fill="#ffc727" fontSize={20} />
              </div>
              <div
                onClick={() => handleDeleteClick(idx)}
                className="w-[40px] h-[40px] rounded-full flex items-center justify-center align-middle bg-trashBg mx-1 hover:cursor-pointer"
              >
                <FaTrash fill="#ff0012" fontSize={20} />
              </div>
            </div>
          ),
          chatbot: <div
            className="w-[40px] h-[40px] rounded-full flex items-center justify-center align-middle bg-eyeBg mx-1 hover:cursor-pointer"
            onClick={() => {
              selectProject({ id: item.id, name: item.name });
              navigate("/dashboard/chatbotMentions", { state: { project: { id: item.id, name: item.name } } });
            }}
          >
            <FaRobot fill="#27debf" fontSize={20} />
          </div>
        }));
        setTableData(parsedData);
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

  const handleDeleteClick = (index) => {
    setSelectedRowIndex(index);
    setIsModalOpen(true);
  };

  const deleteRow = async () => {
    if (selectedRowIndex !== null) {
      const alertId = tableData[selectedRowIndex]?.id;
      console.log(alertId)
      try {
        const res = await axiosReq(`alert/${alertId}`, "delete");
        if (res?.status === 200) {
          const newData = tableData
            .filter((_, index) => index !== selectedRowIndex)
            .map((row, index) => ({
              ...row,
              listNumber: (index + 1).toString(),
            }));
          setTableData(newData);
        } else {
          console.warn("⚠️ Unexpected DELETE response:", res);
        }
      } catch (err) {
        console.error("❌ Error deleting alert:", err);
      }
    }
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRowIndex(null);
  };
  const selectProject = (p) => {
    try {
      // save in localStorage (if you still need it)
      localStorage.setItem("selectedProject", JSON.stringify(p));

      // also save in cookies
      cookies.set("projectId", p.id, { path: "/" });
      cookies.set("projectName", p.name, { path: "/" });
    } catch (err) {
      console.error("❌ Error setting project in storage:", err);
    }
  };
  return (
    <div dir={dir} className="flex w-full flex-col items-center justify-start">
      <div className="flex w-full items-center justify-between p-[20px] border-b border-b-filterGray border-dashed">
        <div className="flex items-center">
          <ProjectIcon width="25px" height="25px" fill="#2e3f59" />
          <span className="pageTitle">{t('page.title')}</span>
        </div>
        <div className="w-[145px] h-[35px]">
          <ButtonMain btFunction={() => navigate("/setUpProject")}>
            <p className="text-[16px]">{t('cta.new_project')}</p>
          </ButtonMain>
        </div>
      </div>

      <div className="w-[96%] my-[20px]  overflow-y-hidden rounded-lg border border-[#f1f1f3]">
        <div className=" w-full min-w-[400px] overflow-x-auto">
          <table className="w-full " >
            <thead>
              <tr className="w-full">
                <th className={`border-b border-dashed border-[#f1f1f3] px-4 py-[20px] ${isFA ? "text-right" : "text-left"} text-base font-IRANYekanExtra text-secondColor`}>{t('headers.row')}</th>
                <th className={`border-b border-dashed border-[#f1f1f3] px-4 py-[20px] ${isFA ? "text-right" : "text-left"} text-base font-IRANYekanExtra text-secondColor`}>{t('headers.project')}</th>
                {/* <th className="border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">کلمات کلیدی</th> */}
                <th className="border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">{t('headers.actions')}</th>
                <th className="border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">{t('headers.assistant')}</th>

              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr
                  key={index}
                  className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } last:border-b-0 border-b w-full border-dashed border-[#f1f1f3]`}
                >
                  <td className={`px-4 py-[20px]   ${isFA ? "text-right font-IRANYekanMedium text-sm" : "text-left font-TimesNewRoman text-[16px]"} `}>{row.listNumber}</td>
                  <td className={`px-4 py-[20px]   ${isFA ? "text-right font-IRANYekanMedium text-sm" : "text-left font-TimesNewRoman text-[16px]"} `}>{row.projectName}</td>
                  {/* <td className="px-4 py-[20px] text-right text-sm font-IRANYekanMedium">{row.keyWord}</td> */}
                  <td className="px-4 py-[20px] text-center text-sm font-IRANYekanMedium">{row.action}</td>
                  <td className="px-4 py-[20px] text-center text-sm font-IRANYekanMedium flex justify-center">
                    {row.chatbot}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <MainModal
          w={"22%"}
          title={t("modal.delete.title")}
          setShowModal={setIsModalOpen}
          buttonName={null}
        >
          <div className="text-center">
            <p className="text-center text-black font-IRANYekanMedium my-4">
              {t("modal.delete.message")}
            </p>
            <div className="flex justify-center space-x-4">
              <button
                className="bg-redBg text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                onClick={deleteRow}
              >
                {t("modal.delete.confirm")}
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                onClick={closeModal}
              >
                {t("modal.delete.cancel")}

              </button>
            </div>
          </div>
        </MainModal>
      )}
    </div>
  );
};

export default ProjectsList;
