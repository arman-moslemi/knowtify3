import {
  ProjectName,
  ProjectKeyword,
  ProjectIncludeKeyword,
  ProjectExcludeKeyword,
  ProjectSelectSource,
} from "../../components/Dashboard";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { axiosReq } from "../../commons/axiosReq";

// ✅ Inline ButtonMain component so it supports onClick
const ButtonMain = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
    >
      {children}
    </button>
  );
};

const ProjectSetting = () => {
  const location = useLocation();
  const alertId = location?.state?.id;

  const [alertData, setAlertData] = useState(null);
  const [updateData, setUpdateData] = useState({
    name: "",
    description: "",
    "required-key-words": [],
    "included-key-words": [],
    "excluded-key-words": [],
    languages: [],
  });

  const fetchAlertById = async () => {
    try {
      const res = await axiosReq(`alert/${alertId}`, "get");
      if (res?.status === 200) {
        setAlertData(res.data);
        setUpdateData(res.data); // Initialize update data with fetched values
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("Error fetching alert by ID:", err);
    }
  };

  const handleUpdate = async () => {
    try {
      const res = await axiosReq(`alert/${alertId}`, "put", updateData);
      if (res?.status === 200) {
        alert("با موفقیت به‌روزرسانی شد!");
        fetchAlertById(); // refresh the data after update
      } else {
        console.warn("Update failed:", res);
      }
    } catch (err) {
      console.error("Error updating alert:", err);
    }
  };

  useEffect(() => {
    if (alertId) {
      fetchAlertById();
    }
  }, [alertId]);

  return (
    <div className="w-[60%] xl:w-[98%] mx-auto">
      <div className="w-[120px] mr-auto mb-2">
        <ButtonMain onClick={handleUpdate}>
          <p>به روزرسانی</p>
        </ButtonMain>
      </div>

      {alertData && (
        <>
          <ProjectName updateData={updateData} setUpdateData={setUpdateData} />
          <ProjectKeyword updateData={updateData} setUpdateData={setUpdateData} />
          <ProjectIncludeKeyword updateData={updateData} setUpdateData={setUpdateData} />
          <ProjectExcludeKeyword updateData={updateData} setUpdateData={setUpdateData} />
          <ProjectSelectSource updateData={updateData} setUpdateData={setUpdateData} />
        </>
      )}
    </div>
  );
};

export default ProjectSetting;
