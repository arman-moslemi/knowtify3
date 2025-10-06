import { ProjectName, ProjectKeyword, ProjectIncludeKeyword, ProjectExcludeKeyword, ProjectSelectSource } from "../../components/Dashboard";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { axiosReq } from "../../commons/axiosReq";
import { ButtonMain } from "../../components";
import Cookies from "universal-cookie";
// ✅ Inline ButtonMain component so it supports onClick
import { useTranslation } from "react-i18next";
import ProjectTelegramWord from "../../components/Dashboard/ProjectSetting/ProjectTelegramWord";
const ProjectSetting = () => {
    const { t, i18n } = useTranslation("projectSetting");
    const location = useLocation();
    // const alertId = location
    //     ?.state
    //         ?.id;

    const [alertData,
        setAlertData] = useState(null);
    const [updateData,
        setUpdateData] = useState({
            name: "",
            description: "",
            required_key_words: [],
            included_key_words: [],
            excluded_key_words: [],
            language: "",
            telegram_channels: []
        });

    const fetchAlertById = async () => {
        try {
            const cookies = new Cookies();
            const res = await axiosReq(`alert/${cookies.get("projectId")}`, "get");
            if (res
                ?.status === 200) {
                console.log(res.data)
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
            const cookies = new Cookies();
            console.log(updateData)
            const res = await axiosReq(`alert/${cookies.get("projectId")}`, "put", updateData);
            if (res
                ?.status === 200) {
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

        fetchAlertById();

    }, []);

    return (
        <div className="w-[70%] mt-6 xl:w-[98%] mx-auto">
            {/* <div className="w-[120px] mr-auto mb-4 h-[40px]">
                <ButtonMain btFunction={handleUpdate}>
                    <div className="flex items-center justify-center">

                        <svg
                            width="24px"
                            height="24px"
                            viewBox="0 0 1024 1024"
                            class="icon"
                            xmlns="http://www.w3.org/2000/svg"><path
                                fill="#fff"
                                d="M771.776 794.88A384 384 0 01128 512h64a320 320 0 00555.712 216.448H654.72a32 32 0 110-64h149.056a32 32 0 0132 32v148.928a32 32 0 11-64 0v-50.56zM276.288 295.616h92.992a32 32 0 010 64H220.16a32 32 0 01-32-32V178.56a32 32 0 0164 0v50.56A384 384 0 01896.128 512h-64a320 320 0 00-555.776-216.384z" /></svg>
                        <p className="mr-1">{t('update')}</p>
                    </div>
                </ButtonMain>
            </div> */}

            {alertData && (<>
                <ProjectName updateData={updateData} setUpdateData={setUpdateData} handleUpdate={handleUpdate} />
                < ProjectKeyword updateData={
                    updateData
                }
                    setUpdateData={
                        setUpdateData
                    }
                    handleUpdate={handleUpdate}
                />
                <ProjectIncludeKeyword updateData={updateData} setUpdateData={setUpdateData} handleUpdate={handleUpdate} />
                < ProjectExcludeKeyword updateData={
                    updateData
                }
                    alertData={alertData}
                    setAlertData={setAlertData}
                    setUpdateData={
                        setUpdateData
                    } handleUpdate={handleUpdate} />
                < ProjectTelegramWord updateData={
                    updateData
                }
                    alertData={alertData}
                    setAlertData={setAlertData}
                    setUpdateData={
                        setUpdateData
                    } handleUpdate={handleUpdate} />
                {/* <ProjectSelectSource updateData={updateData} setUpdateData={setUpdateData}/> */}

            </>
            )}
        </div>
    );
};

export default ProjectSetting;
