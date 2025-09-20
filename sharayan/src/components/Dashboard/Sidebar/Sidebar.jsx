import { useLocation, Link } from "react-router-dom";
import WhiteLogo from "../../../assets/img/knowtifyWhite.png";
import ButtonMain from "../../General/ButtonMain";
import { FaCaretDown } from "react-icons/fa";
import { FaCaretUp } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import {
    UpIcon,
    ProjectIcon,
    MentionsIcon,
    AnalysisIcon,
    CompareIcon,
    PdfIcon,
    ExcelIcon,
    ChatbotIcon,
    SettingIcon
} from "../../../assets/icon";
import Cookies from 'universal-cookie';
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { useEffect, useState } from "react";
import { axiosReq } from "../../../commons/axiosReq";
import { useTranslation } from "react-i18next";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
const Sidebar = ({ sideBarOpen, props }) => {
    const { t, i18n } = useTranslation("sideBar");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const [texts, setTexts] = useState(false);
    const dir = isFA ? "rtl" : "ltr";
    const location = useLocation(); // دریافت مسیر فعلی

    const isActive = (path) => location.pathname === path; // بررسی لینک فعال
    const [projectName, setProjectName] = useState("");

    useEffect(() => {
        // 1) از state صفحه اگر موجود است
        const st = location.state?.project;
        if (st?.name) {
            setProjectName(st.name);
            try { localStorage.setItem("selectedProject", JSON.stringify(st)); } catch { }
            return;
        }
        // 2) از localStorage بخوان
        try {
            const saved = JSON.parse(localStorage.getItem("selectedProject") || "null");
            if (saved?.name) { setProjectName(saved.name); return; }
            // 3) اگر فقط id داشتیم، از API بگیر
            if (saved?.id) {
                axiosReq(`alert/${saved.id}`, "get")
                    .then(res => {
                        const name = res?.data?.name || res?.data?.title;
                        if (name) {
                            setProjectName(name);
                            try { localStorage.setItem("selectedProject", JSON.stringify({ id: saved.id, name })); } catch { }
                        }
                    })
                    .catch(() => { });
            }
        } catch { }
    }, [location.key]); // با هر ناوبری دوباره چک می‌کند
    const cookies = new Cookies();
    const navto = () => {
        return "http://portal.knowtify.ir/" + cookies.get('email')
    }
    const [filters, setFilters] = useState({
        started_at: "",
        finished_at: "",
        sources: ["twitter", "telegram", "instagram"],
        sentiment: [-1, 0, 1],
        tags: [],
        author_score_min: 0,
        author_score_max: 100,
        sort: "published_at",
        favourite: null
    });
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
    const formatDateForAPI = (date) => date.toISOString().slice(0, 10);

    const applyRangeToFilter = () => {
        // به تاریخ روزانه normalize می‌کنیم
        const now = new Date();
        const s = startOfDay(now);
        const e = endOfDay(now);
        s.setMonth(s.getMonth() - 3)
        setFilters((prev) => ({
            ...prev,
            started_at: formatDateForAPI(s),
            finished_at: formatDateForAPI(e),
        }));
    };
    const getMentions = async () => {
        try {

            console.log(filters)

            const cookies = new Cookies();
            const now = new Date();
            const s = startOfDay(now);
            const e = endOfDay(now);
            s.setMonth(s.getMonth() - 3)
            console.log(99)
            console.log(s)
            console.log(e)
            // const response = await axiosReq("mention/" + state?.project?.id + "/340", "get");
            const response = await axiosReq("mentions/" + cookies.get("projectId"), "post", {

                // started_at: "2025-08-26 00:00:00.000",
                started_at: formatDateForAPI(s) + " " + "00:00:00.000",
                finished_at: formatDateForAPI(e) + " " + "00:00:00.000",
                sources: filters.sources,
                sentiment: filters.sentiment,
                tags: filters.tags,
                author_score_min: filters?.author_score_min,
                author_score_max: filters?.author_score_max,
                sort: filters?.sort,
                favourite: filters?.favourite

            });
            console.log(response)

            if ((response?.status === 200 || response?.status === 204)) {
                // var ss = [];
                // ss.push(response.data)
                // setLoading(false)
                // setData(response.data);
                var prot = []

                response?.data?.map((item, index) => {
                    console.log(88)

                    prot.push({
                        listNumber: index + 1,
                        title: item?.title,
                        description: item?.description,
                        short_description: item?.short_description,
                        published_at: item?.published_at,
                        source_type: item?.source_type,
                        source_name: item?.source_name,
                        sentiment: item?.sentiment,
                        author_name: item?.author_name,
                        author_score: item?.author_score,
                        author_followers: item?.author_followers,

                    })
                })
                return prot;

            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };
    const getAuthors = async () => {
        console.log(55);
        const now = new Date();
        const s = startOfDay(now);
        const e = endOfDay(now);
        s.setMonth(s.getMonth() - 3)
        console.log(99)
        console.log(s)
        console.log(e)
        console.log(filters.started_at);
        console.log(filters.finished_at);
        try {
            const response = await axiosReq(`analysis/authors-list/${cookies.get("projectId")}`, "post",
                {
                    start_date: formatDateForAPI(s) + " " + "00:00:00.000",
                    finish_date: formatDateForAPI(e) + " " + "23:59:59.000",
                }
            );
            console.log("Response from API3:");
            console.log(response);

            if (response?.status === 200 || response?.status === 204) {
                var prot = []

                response?.data?.map((item, index) => {
                    console.log(88)

                    prot.push({
                        listNumber: index + 1,
                        writerName: item?.name,
                        socialIcon: item?.source,
                        mentions_count: item?.mentions_count,
                        influence: item?.score,

                    })
                })
                return prot;
                // const data = response?.data || [];
                // setData(data);
            }

        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };
    const exportToExcel = async () => {
        // Sample data


        // const data = [
        //     { name: "Arman", age: 28 },
        //     { name: "Sara", age: 25 },
        // ];
        applyRangeToFilter();
        const data = await getMentions();
        console.log(data)


        // Convert JSON to worksheet
        const worksheet = XLSX.utils.json_to_sheet(data);

        // Create workbook and append sheet
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

        // Generate Excel file and download
        const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
        const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
        saveAs(blob, "data.xlsx");
    };
    const exportToExcelAuthor = async () => {
        // Sample data


        // const data = [
        //     { name: "Arman", age: 28 },
        //     { name: "Sara", age: 25 },
        // ];
        applyRangeToFilter();
        const data = await getAuthors();
        console.log(data)


        // Convert JSON to worksheet
        const worksheet = XLSX.utils.json_to_sheet(data);

        // Create workbook and append sheet
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

        // Generate Excel file and download
        const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
        const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
        saveAs(blob, "data.xlsx");
    };
    return (
        <div className="h-auto">
            <div className="flex items-center justify-between p-4">
                <img
                    src={WhiteLogo}
                    className={`${sideBarOpen
                        ? "w-[150px]"
                        : "w-[50px]"}`}
                    alt="" />
                <div
                    className={`w-[85px] h-[35px] ${sideBarOpen
                        ? "block"
                        : "hidden"}`}>
                    <ButtonMain text="14">
                        <div className="flex items-center justify-center">
                            <UpIcon />
                            <p className="text-[16px]">
                                {t('buttons.upgrade')}
                            </p>
                        </div>
                    </ButtonMain>
                </div>
            </div>
            <ul className="mt-3">
                <li>

                    <div
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6"} py-4`}>
                        {isActive("/dashboard/projects") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                    content: "''"
                                }}></span>
                        )}
                        <ProjectIcon fill="#fff" width="25px" height="25px" />
                        <span
                            className={`text-white font-IRANYekanMedium   ${isFA ? "mr-4" : "ml-4"} ${sideBarOpen
                                ? "block"
                                : "hidden"}`}>
                            {projectName || t('project.name_placeholder')}
                        </span>
                    </div>
                </li>
                <li>
                    <Link
                        to="/dashboard/mentions"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6"} py-4`}>
                        {isActive("/dashboard/mentions") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                    content: "''"
                                }}></span>
                        )}
                        <MentionsIcon fill="#fff" width="25px" height="25px" />
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4"}  ${sideBarOpen
                                ? "block"
                                : "hidden"}`}>
                            {t('menu.mentions')}
                        </span>
                    </Link>
                </li>
                <li>
                    <Link
                        to="/dashboard/analysis"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6"} py-4`}>
                        {isActive("/dashboard/analysis") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                    content: "''"
                                }}></span>
                        )}
                        <AnalysisIcon fill="#fff" width="25px" height="25px" />
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4"}  ${sideBarOpen
                                ? "block"
                                : "hidden"}`}>
                            {t('menu.analysis')}
                        </span>
                    </Link>
                </li>
                <li>
                    <Link
                        to="/dashboard/compare"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6"} py-4`}>
                        {isActive("/dashboard/compare") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                    content: "''"
                                }}></span>
                        )}
                        <CompareIcon fill="#fff" width="25px" height="25px" />
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4"}  ${sideBarOpen
                                ? "block"
                                : "hidden"}`}>
                            {t('menu.compare')}
                        </span>
                    </Link>
                </li>
                <li>
                    <Link
                        to="/dashboard/projectSetting"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6"} py-4`}>
                        {isActive("/dashboard/projectSetting") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                    content: "''"
                                }}></span>
                        )}
                        <SettingIcon fill="#fff" width="25px" height="25px" />
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4"}  ${sideBarOpen
                                ? "block"
                                : "hidden"}`}>
                            {t('menu.project_setting')}
                        </span>
                    </Link>
                </li>
                {/* <li>
                <Link
                        to={"http://chat.knowtify.ir/"+cookies.get('email')}
                        className="relative flex items-center my-[10px] pr-6 py-4">
                        
                        <ChatbotIcon fill="#fff" width="21px" height="21px"/>
                        <span
                            className={`text-white font-IRANYekanMedium mr-4 ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                            چت بات
                        </span>
                    </Link>
                </li> */}
            </ul>
            <hr className="border-b border-b-borderGray mb-4" />
            <span
                className={`text-white font-IRANYekanBold mt-4 mx-4 ${sideBarOpen
                    ? "block"
                    : "hidden"}`}>
                {t('sections.reports')}
            </span>
            <ul className="">
                <li>
                    <Link
                        to="/dashboard/pdf"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6"} py-4`}>
                        {isActive("/dashboard/pdfReport") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                    content: "''"
                                }}></span>
                        )}
                        <PdfIcon fill="#fff" width="25px" height="25px" />
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4"}  ${sideBarOpen
                                ? "block"
                                : "hidden"}`}>
                            {t('menu.pdf_report')}
                        </span>
                    </Link>
                </li>
                <li>
                    {/* <Link
                        to="/dashboard/excel"
                        className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6"} py-4`}>
                        {isActive("/dashboard/excel") && (
                            <span
                                className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                style={{
                                    content: "''"
                                }}></span>
                        )}
                        <ExcelIcon fill="#fff" width="25px" height="25px" />
                        <span
                            className={`text-white font-IRANYekanMedium ${isFA ? "mr-4" : "ml-4"}  ${sideBarOpen
                                ? "block"
                                : "hidden"}`}>
                            {t('menu.excel_report')}
                        </span>
                    </Link> */}
                    <button onClick={() => setTexts(!texts)} className="flex justify-between items-center w-full pr-6 pt-4 pb-2 pl-3" >
                        <div className="flex">
                            <ExcelIcon fill="#fff" width="25px" height="25px" />

                            <p className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                ? "block"
                                : "hidden"} `}>{t('menu.excel_report')}</p>
                        </div>
                        {texts === true ?
                            <FaCaretUp fill="#fff" />
                            :
                            <FaCaretDown fill="#fff" />
                        }
                    </button>
                    {texts === true ?
                        <ul className="mb-4">
                            <li>
                                <Link
                                    //to="/mainAdmin/aboutUs"
                                    onClick={() => exportToExcel()}
                                    className="relative flex items-center  pr-12 pt-4 pb-2">
                                    {isActive("/mainAdmin/aboutUs") && (
                                        <span
                                            className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                            style={{
                                                content: "''"
                                            }}></span>
                                    )}
                                    <span
                                        className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                            ? "block"
                                            : "hidden"} `}>
                                        منشن ها
                                    </span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    onClick={() => exportToExcelAuthor()}
                                    className="relative flex items-center  pr-12 py-2">
                                    {isActive("/mainAdmin/contactUs") && (
                                        <span
                                            className="absolute right-0 top-0 h-full w-[8px] bg-mainColor rounded-l-[20px]"
                                            style={{
                                                content: "''"
                                            }}></span>
                                    )}
                                    <span
                                        className={`text-white font-IRANYekanMedium mr-[10px] ${sideBarOpen
                                            ? "block"
                                            : "hidden"} `}>
                                        تولید کنندگان محتوا
                                    </span>
                                </Link>
                            </li>

                        </ul>
                        :
                        null
                    }
                </li>
            </ul>
            <hr className="border-b border-b-borderGray mb-4" />
            <div className="flex justify-between items-center w-full">
                <Link
                    to={'/dashboard/projects'}
                    className={`relative flex items-center my-[10px]  ${isFA ? "pr-6" : "pl-6"} py-4`}>
                    <ProjectIcon fill="#f7ba34" width="25px" height="25px" />

                    <span
                        className={`font-IRANYekanBold  text-mainColor ${isFA ? "mr-4" : "ml-4"}  ${sideBarOpen
                            ? "block"
                            : "hidden"}`}>
                        {t('menu.back_to_projects')}
                    </span>
                    {isFA ? <FaChevronLeft className="text-mainColor" /> : <FaChevronRight className="text-mainColor" />}
                </Link>


            </div>
        </div>
    );
};

export default Sidebar;
