import {
    PdfIcon,
    EmotionIcon,
    MentionsIcon,
    TagsIcon,
    JenderIcon,
    LocationIcon,
    GroupIcon,
    HashtagIcon,
    CloudIcon,
    ImgIcon
} from "../../../assets/icon";
import {useState} from "react";
import {FaCaretDown} from "react-icons/fa";
const ReportFormat = ({props}) => {
    const [isTimeDropdownOpen,
        setIsTimeDropdownOpen] = useState(false); 
    const [selectedTimeRange,
        setSelectedTimeRange] = useState("7 روز گذشته"); 
    const [isEmotionEnabled,setIsEmotionEnabled] = useState(true); 
    const [isMentionEnabled,setIsMentionEnabled] = useState(false); 
    const [isTagsEnabled,setIsTagsEnabled] = useState(false); 
    const [isJenderEnabled,setIsJenderEnabled] = useState(false); 
    const [isAgeEnabled,setIsAgeEnabled] = useState(false); 
    const [isCountryEnabled,setIsCountryEnabled] = useState(false); 
    const [isCityEnabled,setIsCityEnabled] = useState(false); 
    const [isWriterEnabled,setIsWriterEnabled] = useState(false); 
    const [isHashtagEnabled,setIsHashtagEnabled] = useState(false); 
    const [isCloudwordEnabled,setIsCloudwordEnabled] = useState(false);     
    const toggleTimeDropdown = () => {
        setIsTimeDropdownOpen(!isTimeDropdownOpen);
    };
    
    const handleTimeRangeSelect = (timeRange) => {
        setSelectedTimeRange(timeRange);
        setIsTimeDropdownOpen(false); 
    };
    const toggleEmotion = () => {
        setIsEmotionEnabled(!isEmotionEnabled); 
    };
    const toggleMention = () => {
        setIsEmotionEnabled(!isMentionEnabled); 
    };
    const toggleTags = () => {
        setIsTagsEnabled(!isTagsEnabled); 
    };
    const toggleJender = () => {
        setIsJenderEnabled(!isJenderEnabled); 
    };
    const toggleAge = () => {
        setIsAgeEnabled(!isAgeEnabled); 
    };
    const toggleCountry = () => {
        setIsCountryEnabled(!isCountryEnabled); 
    };
    const toggleCity = () => {
        setIsCityEnabled(!isCityEnabled); 
    };
    const toggleWriter = () => {
        setIsWriterEnabled(!isWriterEnabled); 
    };
    const toggleHashtag = () => {
        setIsHashtagEnabled(!isHashtagEnabled); 
    };
    const toggleCloudword = () => {
        setIsCloudwordEnabled(!isCloudwordEnabled); 
    };
    return ( <> <div className="bg-white rounded-xl mt-[20px]">
        <div
            className="flex items-center justify-between px-[20px] py-[0px] border-b border-dashed border-filterGray">
            <div className="flex items-center">
                <PdfIcon fill="#c1c1c1" height="25px" width="20px"/>
                <div className="flex flex-col mr-3">
                    <span
                        className="pageTitle"
                        style={{
                        marginRight: '0px'
                    }}>
                        گزارش فرمت PDF
                    </span>
                    <span className="text-[12px] font-IRANYekanBold text-textGray">
                        گزارش خود را شخصی سازی کنید.
                    </span>
                </div>
            </div>
            <div className="flex items-center  justify-between  my-5">
                <div className="flex items-center">

                    <span className="font-IRANYekanBold text-[13px] text-black ml-2">
                        انتخاب بازه زمانی
                    </span>

                </div>

                <div className="relative">
                    <div
                        className="border border-midGray rounded-[5px] w-[125px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
                        onClick={toggleTimeDropdown}>
                        <span className="text-midGray text-[12px]">{selectedTimeRange}</span>
                        <FaCaretDown fill="#c1c1c1"/>
                    </div>

                    {isTimeDropdownOpen && (
                        <div
                            className="absolute left-0 mt-0 w-[125px] bg-white  rounded-md shadow-dropbox-shadow">
                            <ul>
                                <li
                                    onClick={() => handleTimeRangeSelect("امروز")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    امروز
                                </li>
                                <li
                                    onClick={() => handleTimeRangeSelect("روز گذشته")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    روز گذشته
                                </li>
                                <li
                                    onClick={() => handleTimeRangeSelect("7 روز گذشته")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    7 روز گذشته
                                </li>
                                <li
                                    onClick={() => handleTimeRangeSelect("30 روز گذشته")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    30 روز گذشته
                                </li>
                                <li
                                    onClick={() => handleTimeRangeSelect("سال گذشته")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    سال گذشته
                                </li>
                                <li
                                    onClick={() => handleTimeRangeSelect("بازه دلخواه")}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]">
                                    بازه دلخواه
                                </li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
        <div className="p-[20px] grid grid-cols-2 gap-6 border-b border-dashed border-filterGray">
            <div
                className="col-span-1 shadow-grid-shadow p-[15px] rounded-[8px] flex justify-between">
                <div className="flex items-center">
                    <EmotionIcon fill="#c1c1c1" height="25px" width="25px"/>
                    <span className="mr-4 font-IRANYekanExtra text-[14px] text-secondColor">
                        احساسات
                    </span>

                </div>

                <label class="inline-flex items-center cursor-pointer" >
                    <input type="checkbox" value="" class="sr-only peer" onClick={toggleEmotion}/>
                    <div
                        class="relative w-11 h-6 bg-[#e9e9e9] peer-focus:outline-none peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:border-gray-300 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-mainColor"></div>

                </label>
            </div>
            <div
                className="col-span-1 shadow-grid-shadow p-[15px] rounded-[8px] flex justify-between">
                <div className="flex items-center">
                    <MentionsIcon fill="#c1c1c1" height="25px" width="25px"/>
                    <span className="mr-4 font-IRANYekanExtra text-[14px] text-secondColor">
                        منشن ها
                    </span>

                </div>

                <label class="inline-flex items-center cursor-pointer" >
                    <input type="checkbox" value="" class="sr-only peer"onClick={toggleMention}/>
                    <div
                        class="relative w-11 h-6 bg-[#e9e9e9] peer-focus:outline-none peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:border-gray-300 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-mainColor"></div>

                </label>
            </div>
            <div
                className="col-span-1 shadow-grid-shadow p-[15px] rounded-[8px] flex justify-between">
                <div className="flex items-center">
                    <TagsIcon fill="#c1c1c1" height="25px" width="25px"/>
                    <span className="mr-4 font-IRANYekanExtra text-[14px] text-secondColor">
                        تگ ها
                    </span>

                </div>

                <label class="inline-flex items-center cursor-pointer" >
                    <input type="checkbox" value="" class="sr-only peer"onClick={toggleTags}/>
                    <div
                        class="relative w-11 h-6 bg-[#e9e9e9] peer-focus:outline-none peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:border-gray-300 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-mainColor"></div>

                </label>
            </div>
            <div
                className="col-span-1 shadow-grid-shadow p-[15px] rounded-[8px] flex justify-between">
                <div className="flex items-center">
                    <JenderIcon fill="#c1c1c1" height="25px" width="25px"/>
                    <span className="mr-4 font-IRANYekanExtra text-[14px] text-secondColor">
                        جنسیت
                    </span>

                </div>

                <label class="inline-flex items-center cursor-pointer" >
                    <input type="checkbox" value="" class="sr-only peer"onClick={toggleJender}/>
                    <div
                        class="relative w-11 h-6 bg-[#e9e9e9] peer-focus:outline-none peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:border-gray-300 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-mainColor"></div>

                </label>
            </div>
            <div
                className="col-span-1 shadow-grid-shadow p-[15px] rounded-[8px] flex justify-between">
                <div className="flex items-center">
                    <JenderIcon fill="#c1c1c1" height="25px" width="25px"/>
                    <span className="mr-4 font-IRANYekanExtra text-[14px] text-secondColor">
                        سن
                    </span>

                </div>

                <label class="inline-flex items-center cursor-pointer" >
                    <input type="checkbox" value="" class="sr-only peer"onClick={toggleAge}/>
                    <div
                        class="relative w-11 h-6 bg-[#e9e9e9] peer-focus:outline-none peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:border-gray-300 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-mainColor"></div>

                </label>
            </div>
            <div
                className="col-span-1 shadow-grid-shadow p-[15px] rounded-[8px] flex justify-between">
                <div className="flex items-center">
                    <LocationIcon fill="#c1c1c1" height="25px" width="25px"/>
                    <span className="mr-4 font-IRANYekanExtra text-[14px] text-secondColor">
                        کشورها
                    </span>

                </div>

                <label class="inline-flex items-center cursor-pointer" >
                    <input type="checkbox" value="" class="sr-only peer"onClick={toggleCountry}/>
                    <div
                        class="relative w-11 h-6 bg-[#e9e9e9] peer-focus:outline-none peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:border-gray-300 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-mainColor"></div>

                </label>
            </div>
            <div
                className="col-span-1 shadow-grid-shadow p-[15px] rounded-[8px] flex justify-between">
                <div className="flex items-center">
                    <LocationIcon fill="#c1c1c1" height="25px" width="25px"/>
                    <span className="mr-4 font-IRANYekanExtra text-[14px] text-secondColor">
                        شهرها
                    </span>

                </div>

                <label class="inline-flex items-center cursor-pointer" >
                    <input type="checkbox" value="" class="sr-only peer"onClick={toggleCity}/>
                    <div
                        class="relative w-11 h-6 bg-[#e9e9e9] peer-focus:outline-none peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:border-gray-300 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-mainColor"></div>

                </label>
            </div>
            <div
                className="col-span-1 shadow-grid-shadow p-[15px] rounded-[8px] flex justify-between">
                <div className="flex items-center">
                    <GroupIcon fill="#c1c1c1" height="25px" width="25px"/>
                    <span className="mr-4 font-IRANYekanExtra text-[14px] text-secondColor">
                        تولیدکنندگان محتوا
                    </span>

                </div>

                <label class="inline-flex items-center cursor-pointer" >
                    <input type="checkbox" value="" class="sr-only peer"onClick={toggleWriter}/>
                    <div
                        class="relative w-11 h-6 bg-[#e9e9e9] peer-focus:outline-none peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:border-gray-300 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-mainColor"></div>

                </label>
            </div>
            <div
                className="col-span-1 shadow-grid-shadow p-[15px] rounded-[8px] flex justify-between">
                <div className="flex items-center">
                    <HashtagIcon fill="#c1c1c1" height="25px" width="25px"/>
                    <span className="mr-4 font-IRANYekanExtra text-[14px] text-secondColor">
                        هشتگ های ترند شده
                    </span>

                </div>

                <label class="inline-flex items-center cursor-pointer" >
                    <input type="checkbox" value="" class="sr-only peer"onClick={toggleHashtag}/>
                    <div
                        class="relative w-11 h-6 bg-[#e9e9e9] peer-focus:outline-none peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:border-gray-300 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-mainColor"></div>

                </label>
            </div>
            <div
                className="col-span-1 shadow-grid-shadow p-[15px] rounded-[8px] flex justify-between">
                <div className="flex items-center">
                    <CloudIcon fill="#c1c1c1" height="25px" width="25px"/>
                    <span className="mr-4 font-IRANYekanExtra text-[14px] text-secondColor">
                        ابرکلمات
                    </span>

                </div>

                <label class="inline-flex items-center cursor-pointer" >
                    <input type="checkbox" value="" class="sr-only peer"onClick={toggleCloudword}/>
                    <div
                        class="relative w-11 h-6 bg-[#e9e9e9] peer-focus:outline-none peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:border-gray-300 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-mainColor"></div>

                </label>
            </div>
        </div>
        <div className="flex items-center justify-between">
            <div className="flex items-center">
                <ImgIcon/>
                
            </div>
        </div>
    </div> </>
    )
}

export default ReportFormat;