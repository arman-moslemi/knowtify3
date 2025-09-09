import {
    GroupIcon,
    Telegram,
    Instagram,
    YoutubeIcon,
    WebIcon,
    TimeIcon,
    Twitter
} from "../../../assets/icon";
import { Link } from "react-router-dom";
import { FaCaretDown, FaEye } from "react-icons/fa";
import React, { useState, useEffect } from 'react';
import { ButtonMain } from "../..";
import { axiosReq } from "../../../commons/axiosReq";
import DatePicker from "react-multi-date-picker"
import Cookies from "universal-cookie";

const Writer = ({ id, stDate, enDate, timeRange }) => {


    const toggleTimeDropdown = () => {
        setIsTimeDropdownOpen(!isTimeDropdownOpen);
    };
    const [isTextVisible, setIsTextVisible] = useState(true);
    const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
    const [selectedTimeRange, setSelectedTimeRange] = useState("30 روز گذشته");
    const [isLocationDropDown, setIsLocationDropDown] = useState(false);
    const cookies = new Cookies();
    const [isCustomOpen, setIsCustomOpen] = useState(false);
    const [fromDate, setFromDate] = useState(null); // Date | null
    const [toDate, setToDate] = useState(null);     // Date | null
    const [showFromPicker, setShowFromPicker] = useState(false);
    const [data, setData] = useState([]);
    const [showToPicker, setShowToPicker] = useState(false);

    const projectId = id ? id : cookies.get("projectId");

    const [filters, setFilters] = useState({
        started_at: stDate ? stDate : "",
        finished_at: enDate ? enDate : "",
        sources: [],
        sentiment: [],
        tags: [],
        author_score_min: 0,
        author_score_max: 0,
        sort: ""
    });

    const getData = async (start, end) => {
        console.log(55);

        console.log(filters.started_at);
        console.log(filters.finished_at);
        try {
            const response = await axiosReq(`analysis/authors-list/${projectId}`, "post",
                {
                    start_date: start ? start : filters.started_at + " " + "00:00:00.000",
                    finish_date: end ? end : filters.finished_at + " " + "23:59:59.000",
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
                        socialIcon: item?.source === "telegram" ? <Telegram /> : item?.source === "twitter" ? <Twitter /> : item?.source === "instagram" ? <Instagram /> : item?.source === "youtube" ? <YoutubeIcon /> : <WebIcon />,
                        mention: item?.mentions_count,
                        influence: item?.score,

                    })
                })
                setData(prot);
                // const data = response?.data || [];
                // setData(data);
            }

        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };
    useEffect(() => {
        // set default range = 7 days ago until today
        const range = getPredefinedRange("30 روز گذشته");
        if (range) {
            applyRangeToFilter(range.start, range.end);
            setSelectedTimeRange("30 روز گذشته");
        }
    }, []); // run only once when component mounts
    useEffect(() => {
        getData();
    }, [filters]);

    useEffect(() => {
        getData(stDate, enDate);
        if (timeRange) {
            setSelectedTimeRange(timeRange);
        }
    }, [stDate, enDate]);


    const [tableData,
        setTableData] = useState([
            {
                listNumber: "1",
                writerName: "خبرگزاری تسنیم",
                socialIcon: <WebIcon />,
                // gender: "سازمان",
                mention: "91",
                influence: "5.7"
            }, {
                listNumber: "2",
                writerName: "مشرق نیوز",
                socialIcon: <WebIcon />,
                //gender: "سازمان",
                mention: "76",
                influence: "5.1"
            }, {
                listNumber: "3",
                writerName: "حسنا رفیعی",
                socialIcon: <Twitter />,
                // gender: "زن",
                mention: "36",
                influence: "3.6"
            }, {
                listNumber: "4",
                writerName: "milad.Alavi",
                socialIcon: <Instagram />,
                // gender: "مرد",
                mention: "14",
                influence: "2.9"
            }, {
                listNumber: "5",
                writerName: "روزبه قادری",
                socialIcon: <Twitter />,
                //gender: "مرد",
                mention: "5",
                influence: "2.9"
            },
            {
                listNumber: "6",
                writerName: "علی طالبزاده",
                socialIcon: <Telegram />,
                // gender: "مرد",
                mention: "14",
                influence: "8.7"
            }, {
                listNumber: "7",
                writerName: "HomaA",
                socialIcon: <Instagram />,
                //gender: "زن",
                mention: "21",
                influence: "5.3"
            }, {
                listNumber: "8",
                writerName: "A.Alireza",
                socialIcon: <YoutubeIcon />,
                // gender: "مرد",
                mention: "14",
                influence: "6.2"
            }, {
                listNumber: "9",
                writerName: "Yasaman9776",
                socialIcon: <WebIcon />,
                // gender: "زن",
                mention: "2",
                influence: "1.2"
            }, {
                listNumber: "10",
                writerName: "AtaTa",
                socialIcon: <Twitter />,
                //gender: "مرد",
                mention: "1",
                influence: "6.5"
            }
        ]);


    const [visibleRows, setVisibleRows] = useState(5); // تعداد اولیه ردیف‌های قابل مشاهده




    const loadMoreRows = () => {
        setVisibleRows(prev => prev + 5); // اضافه کردن 5 ردیف بیشتر
    };


    // --- Helpers: تاریخ ---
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
    const formatFa = (d) => {
        if (!d) return "";
        try { return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "2-digit", day: "2-digit" }).format(d); }
        catch { return ""; }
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

    const applyCustomRange = () => {
        if (!fromDate || !toDate) return;

        let s = fromDate;
        let e = toDate;

        if (s > e) [s, e] = [e, s];

        setSelectedTimeRange(`${s} تا ${e}`);
        applyRangeToFilter(s, e);

        setIsTimeDropdownOpen(false);
        setIsCustomOpen(false);
        setShowFromPicker(false);
        setShowToPicker(false);
    };


    // بازه‌های از پیش تعریف‌شده
    const getPredefinedRange = (label) => {
        const now = new Date();
        switch (label) {
            case "امروز": {
                return { start: startOfDay(now), end: endOfDay(now) };
            }
            case "روز گذشته": {
                const y = new Date(now);
                y.setDate(y.getDate() - 1);
                return { start: startOfDay(y), end: endOfDay(y) };
            }
            case "7 روز گذشته": {
                // شامل امروز: ۷ روز کامل تا پایان امروز
                const s = new Date(now);
                s.setDate(s.getDate() - 6);
                return { start: startOfDay(s), end: endOfDay(now) };
            }
            case "30 روز گذشته": {
                const s = new Date(now);
                s.setDate(s.getDate() - 29);
                return { start: startOfDay(s), end: endOfDay(now) };
            }
            // case "سال گذشته": {
            //   const s = new Date(now);
            //   s.setFullYear(s.getFullYear() - 1);
            //   return { start: startOfDay(s), end: endOfDay(now) };
            // }
            default:
                return null;
        }
    };

    // انتخاب بازه آماده/دلخواه
    const handleTimeRangeSelect = (label) => {
        if (label !== "بازه دلخواه") {
            setSelectedTimeRange(label);
            setIsCustomOpen(false);
            setShowFromPicker(false);
            setShowToPicker(false);
            setIsTimeDropdownOpen(false);

            const range = getPredefinedRange(label);
            if (range) {
                applyRangeToFilter(range.start, range.end);
            }
            return;
        }

        // بازه دلخواه
        setIsCustomOpen(true);
        setIsTimeDropdownOpen(true);
        setShowFromPicker(true);
    };

    const cancelCustomRange = () => {
        setIsCustomOpen(false);
        setShowFromPicker(false);
        setShowToPicker(false);
    };

    // ریست فیلترها (دکمه «حذف فیلترها»)
    const clearFilters = () => {
        setSelectedTimeRange("7 روز گذشته");
        setFromDate(null);
        setToDate(null);
        setIsCustomOpen(false);
        setIsTimeDropdownOpen(false);
        // پاک کردن تاریخ‌ها در فیلتر والد
        setFilters((prev) => ({
            ...prev,
            started_at: "",
            finished_at: "",
            // در صورت تمایل می‌تونی بقیه فیلدها رو هم ریست کنی:
            // sources: [],
            // sentiment: [],
            // tags: [],
            // author_score_min: 0,
            // author_score_max: 0,
            // sort: ""
        }));
    };




    return (<> <div
        className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
        <div className="flex items-center">
            <GroupIcon fill="#c1c1c1" />
            <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                تولیدکنندگان محتوا
            </span>
        </div>
        <div className={`flex items-center b1115:justify-start b1115:ml-8 ${isTextVisible ? "justify-between" : "justify-center"}  `}>
            <div className="flex items-center b1115:ml-4 ml-2">
                <TimeIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
                {isTextVisible && (
                    <span className="font-IRANYekanBold text-base text-black mr-2">
                        انتخاب بازه زمانی
                    </span>
                )}
            </div>

            {isTextVisible && (
                <div className="relative">
                    {/* دکمه انتخاب بازه */}
                    <div
                        className="border border-midGray rounded-[5px] min-w-[145px] w-auto h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer bg-white"
                        onClick={toggleTimeDropdown}
                    >
                        <span className="text-midGray ">{selectedTimeRange}</span>
                        <FaCaretDown fill="#c1c1c1" />
                    </div>

                    {/* لیست بازه‌ها */}
                    {isTimeDropdownOpen && (
                        <div className="absolute left-0 mt-0 w-[220px] bg-white rounded-md shadow-dropbox-shadow z-50">
                            <ul className="max-h-[240px] overflow-auto">
                                <li onClick={() => handleTimeRangeSelect("امروز")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">امروز</li>
                                <li onClick={() => handleTimeRangeSelect("روز گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">روز گذشته</li>
                                <li onClick={() => handleTimeRangeSelect("7 روز گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">7 روز گذشته</li>
                                <li onClick={() => handleTimeRangeSelect("30 روز گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">30 روز گذشته</li>
                                {/* <li onClick={() => handleTimeRangeSelect("سال گذشته")} className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium">سال گذشته</li> */}

                                {/* گزینه‌ی بازه دلخواه */}
                                <li
                                    onClick={() => handleTimeRangeSelect("بازه دلخواه")}
                                    className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm font-IRANYekanMedium ${isCustomOpen ? "bg-gray-50" : ""}`}
                                >
                                    بازه دلخواه
                                </li>
                            </ul>

                            {/* ساب‌منو: باکس سفید سمت راست دراپ‌دان */}
                            {isCustomOpen && (
                                <div className="absolute top-0 left-[calc(100%+8px)] w-[360px] bg-white rounded-md shadow-xl z-50 p-4">
                                    {/* فلش کوچیک */}
                                    <div className="absolute top-3 -left-2 w-0 h-0 border-y-[8px] border-y-transparent border-r-[8px] border-r-white drop-shadow" />

                                    <div className="font-IRANYekanBold text-gray-500 mb-2">انتخاب بازه دلخواه</div>

                                    <div className="flex items-center gap-3">
                                        {/* از تاریخ */}
                                        <div className="flex-1">
                                            <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">از تاریخ</label>
                                            {/* <DatePicker
                                    show={showFromPicker}
                                    position="center"
                                    direction="rtl"
                                    locale="fa"
                                    defaultValue={fromDate || undefined}
                                    inputClass="w-full h-[38px] border border-gray-300 font-IRANYekanMedium rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]"
                                    inputAttributes={{ placeholder: "از تاریخ" }}
                                    onChange={(e) => {
                                      const d = new Date(e.value);
                                      setFromDate(d);
                                      setShowFromPicker(false);
                                      setShowToPicker(true);
                                    }}
                                  /> */}
                                            <DatePicker
                                                show={showFromPicker}
                                                onChange={(dateObject) => {
                                                    if (!dateObject) return;
                                                    const formatted = dateObject.format("YYYY-MM-DD");
                                                    setFromDate(formatted); // ← اینو مستقیم برای API بفرست
                                                    setShowFromPicker(false);
                                                    setShowToPicker(true);
                                                }}

                                                inputAttributes={{ placeholder: "از تاریخ" }}
                                                inputClass="w-full h-[38px] border border-gray-300 font-IRANYekanMedium rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]"
                                            />
                                        </div>

                                        {/* تا تاریخ */}
                                        <div className="flex-1">
                                            <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">تا تاریخ</label>
                                            {/* <DatePicker
                                    show={showToPicker}
                                    position="center"
                                    direction="rtl"
                                    locale="fa"
                                    defaultValue={toDate || undefined}
                                    inputClass="w-full h-[38px] border font-IRANYekanMedium border-gray-300 rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]"
                                    inputAttributes={{ placeholder: "تا تاریخ" }}
                                    onChange={(e) => {
                                      const d = new Date(e.value);
                                      setToDate(d);
                                      setShowToPicker(false);
                                    }}
                                  /> */}
                                            <DatePicker
                                                onChange={(dateObject) => {
                                                    if (!dateObject) return;
                                                    const formatted = dateObject.format("YYYY-MM-DD");
                                                    setToDate(formatted);
                                                    setShowToPicker(false);
                                                }}

                                                inputAttributes={{ placeholder: "تا تاریخ" }}
                                                inputClass="w-full h-[38px] border border-gray-300 font-IRANYekanMedium rounded-md px-2 text-sm focus:outline-none focus:border-[#0b94ca]"

                                            />
                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-2 mt-4">
                                        <button
                                            onClick={applyCustomRange}
                                            disabled={!fromDate || !toDate}
                                            className="px-3 py-1.5 rounded-md text-sm bg-mainColor font-IRANYekanBold hover:bg-bronzs text-white disabled:opacity-50"
                                        >
                                            اعمال بازه
                                        </button>
                                        <button
                                            onClick={cancelCustomRange}
                                            className="px-3 py-1.5 rounded-md text-sm bg-gray-200 font-IRANYekanBold text-gray-700"
                                        >
                                            انصراف
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    </div> < div className="overflow-x-auto w-[96%] mx-auto my-[20px] rounded-lg border border-[#f1f1f3]" > <table className="table-auto w-full min-w-[500px] border-collapse  ">

        <thead className="">
            <tr>
                <th
                    className="w-1/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">ردیف</th>
                <th
                    className="w-4/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">نام نویسنده</th>
                <th

                    className="w-3/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">تعداد منشن</th>
                <th
                    className="w-3/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">ضریب نفوذ</th>

            </tr>
        </thead>

        <tbody>
            {data.slice(0, visibleRows).map((row, index) => (<tr
                key={index}
                className={`${index % 2 === 0
                    ? "bg-white"
                    : "bg-gray-50"} last:border-b-0 border-b border-dashed border-[#f1f1f3]`}>
                <td className=" px-4 py-[20px]  text-right text-sm font-IRANYekanMedium">
                    {row.listNumber}
                </td>
                <td
                    className=" px-4 py-[20px]  text-right  text-base font-IRANYekanMedium">
                    <Link to={""} className="flex items-center">
                        {/* Link to social media */}
                        <div className="w-[25px] h-[25px] rounded-full ml-3">{row.socialIcon}</div>
                        <span>{row.writerName}</span>
                    </Link>
                </td>


                <td className=" px-4 py-[20px]  text-center text-base font-IRANYekanMedium">
                    {row.mention}

                </td>
                <td className=" px-4 py-[20px]  text-center text-base font-IRANYekanMedium">
                    {row.influence}

                </td>
            </tr>
            ))}

        </tbody>
    </table> </div>
        <div className="w-[140px] xs:w-[94%] h-[40px] mx-auto block mb-5">
            <ButtonMain text="14" btFunction={loadMoreRows}>
                <p className="text-[16px]">
                    مشاهده بیشتر
                </p > </ButtonMain> </div>

    </>);
};

export default Writer;
