import {FaCog, FaCaretDown} from "react-icons/fa";
import {ButtonMain} from "../../../components";
import { InputWithIcon } from "../../General";
import {MainModal} from "../../../components";
import { useState } from "react";
const ProjectName = () => {
    const [projectName, setProjectName] = useState("مسعود پزشکیان");
    const [inputValue, setInputValue] = useState(""); // ذخیره مقدار اینپوت
    const [confirmNameModal,setConfirmNameModal] = useState(false);
    const [successModal,setSuccessModal] = useState(false);
    const [languageDropdown,setLanguageDropdown] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState("فارسی");
    const [savedLanguage, setSavedLanguage] = useState("فارسی");
    const handleOpenConfirmModal = () => {
       
        setConfirmNameModal(true); // باز کردن مودال
    };
    // تابع برای ذخیره نام پروژه
    const handleSave = () => {
        if (inputValue.trim()) {
            setProjectName(inputValue); // به‌روزرسانی نام پروژه
        }
        setSavedLanguage(selectedLanguage);
        setSuccessModal(true);
        setConfirmNameModal(false);
        
    };
    const closeConfirmModal = () => {
        setConfirmNameModal(false);
       setSuccessModal(true);
    };
    const closeSuccessModal = () => {
        
       setSuccessModal(false);
    };
    const toggleLanguageDropdown = () => {
        setLanguageDropdown(!languageDropdown);
      };
      const handleLanguageSelect = (selectedLanguage) => {
        setSelectedLanguage(selectedLanguage);
        setLanguageDropdown(false); // بستن dropdown بعد از انتخاب
      };
    return (
        <div className="bg-white rounded-xl">
            <div
                className="flex items-center  p-[20px] border-b border-dashed border-filterGray">
                <FaCog fill="#2e3f59" fontSize={25}/>
                <div className="flex flex-col mr-2">
                    <span className="font-IRANYekanExtra text-[15px] text-secondColor">
                        تنظیمات پروژه{" "}
                        <span className="text-mainColor mx-1">
                        {projectName}
                        </span>
                    </span>
                    <span className="text-[#929292] font-IRANYekanMedium text-xs mt-1">
                        ساخته شده در تاریخ : 1403/07/25
                    </span>
                </div>
            </div>
            <div className="py-[30px] grid grid-cols-7 md:grid-cols-4 gap-5 px-[20px] items-end">
                <div className="col-span-4">
                    <InputWithIcon
                        placeholder={projectName}
                        label={<> عنوان پروژه < span className = "text-red" >*</span> </>}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        
                        />
                </div>
                <div className="col-span-2 md:col-span-3">
                    <span className="mb-2 text-sm font-medium text-black font-IRANYekanExtra">
                        انتخاب زبان<span className="text-red">*</span>
                    </span>
                   <div className="relative">
                   <div onClick={toggleLanguageDropdown}
                        className="border border-inputBorder rounded-[5px] w-full h-[40px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer mt-1">
                        <span className="text-midGray">{selectedLanguage}</span>
                        <FaCaretDown fill="#c1c1c1"/>
                    </div>
                    {languageDropdown && (
            <div className="absolute left-0 mt-0 w-full bg-white  rounded-md shadow-dropbox-shadow">
              <ul>
                <li
                  onClick={() => handleLanguageSelect("فارسی")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  فارسی
                </li>
                <li
                  onClick={() => handleLanguageSelect("انگلیسی")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  انگلیسی
                </li>
                <li
                  onClick={() => handleLanguageSelect("همه")}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                >
                  همه
                </li>
                </ul></div>)}
                   </div>
                </div>
                <div className="col-span-1">
                    <div className="h-[40px]">
                        <ButtonMain btFunction={handleOpenConfirmModal}>
                            <p className="text-[16px]">
                                ذخیره
                            </p>
                        </ButtonMain>
                    </div>
                </div>
            </div>
            {confirmNameModal && (
                <MainModal w={"22%"}
                title={"ذخیره تغییرات"}
                setShowModal={setConfirmNameModal}
                buttonName={null}>
                    <div className="text-center">
                        <p className="text-center text-black font-IRANYekanMedium my-4">
                            آیا از ذخیره ی تغییرات اعمال شده اطمینان دارید ؟
                        </p>
                       
                        <div className="flex justify-center space-x-4">
                            <button
                                onClick={handleSave}
                                className="bg-mainColor text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                                
                            >
                                بله
                            </button>
                            <button
                                className="bg-gray-300 text-black px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                                onClick={closeConfirmModal}
                            >
                                لغو
                            </button>
                        </div>
                    </div>
                </MainModal>
            )}
             {successModal && (
                <MainModal w={"22%"}
                title={""}
                setShowModal={setConfirmNameModal}
                buttonName={null}>
                    <div className="text-center">
                        <p className="text-center text-black font-IRANYekanMedium my-4">
                           تغییرات خواسته شده با موفقیت اعمال شد!
                        </p>
                       
                        <div className="flex justify-center space-x-4">
                            <button
                                onClick={closeSuccessModal}
                                className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                                
                            >
                                ادامه
                            </button>
                         
                        </div>
                    </div>
                </MainModal>
            )}
        </div>
    )
}

export default ProjectName;