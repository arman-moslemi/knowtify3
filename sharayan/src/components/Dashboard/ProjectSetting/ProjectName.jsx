import { FaCog, FaCaretDown } from "react-icons/fa";
import { InputWithIcon } from "../../General";
import { useEffect, useState } from "react";
import { ButtonMain, MainModal } from "../../../components";
import { useTranslation } from "react-i18next";
const ProjectName = ({ alertData, updateData, setUpdateData, handleUpdate }) => {
    const { t, i18n } = useTranslation("projectSetting");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const [inputValue,
        setInputValue] = useState(updateData.name);
    const [addModalOpen, setAddModalOpen] = useState(false);
    const [selectedLanguage,
        setSelectedLanguage] = useState(updateData?.language == "fa"
            ? t('project.setting.languages.options.fa')
            : updateData?.language == "en"
                ? t('project.settings.languages.options.en')
                : t('project.settings.languages.options.all'));
    const [languageDropdown,
        setLanguageDropdown] = useState(false);
    const [description,
        setDescription] = useState(updateData.description);

    const openAddModal = () => setAddModalOpen(true);
    const closeAddModal = () => {
        setAddModalOpen(false);
        // setNewTag("");
    };

    useEffect(() => {
        if (alertData
            ?.name) {
            setInputValue(alertData.name);
            setUpdateData((prev) => ({
                ...prev,
                name: alertData.name
            }));
        }
        if (alertData
            ?.language
            ?.length) {
            const lang = alertData
                .language == "fa"
                ? t('project.setting.languages.options.fa')
                : alertData
                    .language == "en"
                    ? t('project.settings.languages.options.en')
                    : t('project.settings.languages.options.all');
            setSelectedLanguage(lang);
            setUpdateData((prev) => ({
                ...prev,
                language: alertData.language
            }));
        }
    }, [alertData]);

    const handleNameChange = (e) => {
        const val = e.target.value;
        setInputValue(val);
        setUpdateData((prev) => ({
            ...prev,
            name: val
        }));
    };

    const handleLanguageSelect = (lang) => {
        setSelectedLanguage(lang);
        const langCode = lang === t('project.settings.languages.options.fa')
            ? ["fa"]
            : lang === t('project.settings.languages.options.en')
                ? "en"
                : "fa";
        setUpdateData((prev) => ({
            ...prev,
            language: langCode
        }));
        setLanguageDropdown(false);
    };
    const handleDescriptionChange = (e) => {
        const val = e.target.value;
        setDescription(val);
        setUpdateData((prev) => ({
            ...prev,
            description: val // Update description in the state
        }));
    };
    return (
        <div className="bg-white rounded-xl">
            <div
                className="flex items-center p-[20px] border-b border-dashed border-filterGray">
                <FaCog fill="#2e3f59" fontSize={25} />
                <div className="flex w-full justify-between items-center mr-2">
                    <div className="flex">
                        <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-1" : "ml-2"} `}>
                            {t('project.settings.title')}

                        </span>
                        <span className="text-mainColor font-IRANYekanExtra text-[15px] mx-3 ">{inputValue}</span>
                        <span className="text-[#929292] font-IRANYekanMedium text-xs mt-1">
                            {/* ساخته شده در تاریخ : 1403/07/25 */}
                        </span>
                    </div>
                    <div className="w-[85px] h-[40px]">
                        <ButtonMain btFunction={handleUpdate}>
                            <p className="text-[16px]">
                                {t('project.keywordsMain.chip.edit')}
                            </p>
                        </ButtonMain>
                    </div>
                </div>
            </div>

            <div
                className="py-[30px] grid grid-cols-7 md:grid-cols-4 gap-5 px-[20px] items-end">
                <div className="col-span-7">
                    <InputWithIcon
                        placeholder={t('project.settings.name.label')}
                        label={<> {t('project.settings.name.label')}< span className="text-red" >*</span> </>}
                        value={inputValue}
                        onChange={handleNameChange} />
                </div>

                {/* <div className="col-span-2 md:col-span-3">
                    <span className="mb-2 text-sm font-medium text-black font-IRANYekanExtra">
                        {t('project.settings.languages.label')}<span className="text-red">*</span>
                    </span>
                    <div className="relative">
                        <div
                            onClick={() => setLanguageDropdown(!languageDropdown)}
                            className="border border-inputBorder rounded-[5px] w-full h-[40px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer mt-1">
                            <span className="text-midGray">{selectedLanguage}</span>
                            <FaCaretDown fill="#c1c1c1" />
                        </div>

                        {languageDropdown && (
                            <div
                                className="absolute left-0 mt-0 w-full bg-white rounded-md shadow-dropbox-shadow z-10">
                                <ul>
                                    <li
                                        onClick={() => handleLanguageSelect("فارسی")}
                                        className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm">
                                        {t('project.settings.languages.options.fa')}
                                    </li>
                                    <li
                                        onClick={() => handleLanguageSelect("انگلیسی")}
                                        className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm">
                                        {t('project.settings.languages.options.en')}
                                    </li>

                                </ul>
                            </div>
                        )}
                    </div>
                </div> */}
                <div className="col-span-7">
                    <div className="w-full">

                        <label
                            className="block mb-2 text-sm  text-black font-IRANYekanBold">
                            {t('project.settings.description.label')}
                        </label>

                        <div
                            className="border flex align-middle rounded-md items-center py-[5px] px-[10px] bg-white
                             border-inputBorder
                         ">

                            <textarea value={description} onChange={handleDescriptionChange} // Set value and onChange handler
                                placeholder={t('project.settings.description.label')} className="border-none min-h-[150px] outline-none font-IRANYekanNormal text-sm w-full" />

                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectName;
