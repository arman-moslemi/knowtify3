import { useState, useEffect } from "react";
import { FaCaretDown } from "react-icons/fa";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { TimeIcon } from "../../../assets/icon";
import { useTranslation } from "react-i18next";
import { defaultLanguage } from "../../../commons/inFormTypes";
const DateRangePicker = ({ filters, setFilters, defaultRange = "last30", onLabelChange, timeRange,
    propagateToParent = true
}) => {
    const { t, i18n } = useTranslation("analytics");
    const isFA = (i18n.language || "fa").startsWith("fa");

    const [isTextVisible, setIsTextVisible] = useState(true);
    const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
    const [selectedTimeRange, setSelectedTimeRange] = useState(t(`ranges.${defaultRange}`));
    const [isCustomOpen, setIsCustomOpen] = useState(false);
    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);
    const [fromDatej, setFromDatej] = useState(null);
    const [toDatej, setToDatej] = useState(null);
    const [showFromPicker, setShowFromPicker] = useState(false);
    const [showToPicker, setShowToPicker] = useState(false);
    const notifyParent = (label) => {
        if (propagateToParent) {
            onLabelChange?.(label);
        }
    }
    // helpers unchanged...
    const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
    const endOfDay = (d) => { const x = new Date(d); x.setHours(23, 59, 59, 999); return x; };
    const formatDateForAPI = (date) => date.toISOString().slice(0, 10);

    const getPredefinedRange = (key) => {
        const now = new Date();
        switch (key) {
            case "today": return { start: startOfDay(now), end: endOfDay(now) };
            case "yesterday": { const y = new Date(now); y.setDate(y.getDate() - 1); return { start: startOfDay(y), end: endOfDay(y) }; }
            case "last7": { const s = new Date(now); s.setDate(s.getDate() - 6); return { start: startOfDay(s), end: endOfDay(now) }; }
            case "last30": { const s = new Date(now); s.setDate(s.getDate() - 29); return { start: startOfDay(s), end: endOfDay(now) }; }
            default: return null;
        }
    };

    const applyRangeToFilter = (start, end) => {
        setFilters(prev => ({
            ...prev,
            started_at: formatDateForAPI(start),
            finished_at: formatDateForAPI(end),
        }));
    };

    const handleTimeRangeSelect = (key) => {
        if (key !== "custom") {
            const label = t(`ranges.${key}`);
            setSelectedTimeRange(label);
            notifyParent(label);
            setIsCustomOpen(false);
            setShowFromPicker(false);
            setShowToPicker(false);
            setIsTimeDropdownOpen(false);

            const range = getPredefinedRange(key);
            if (range) applyRangeToFilter(range.start, range.end);
            return;
        }

        setIsCustomOpen(true);
        setIsTimeDropdownOpen(true);
        setShowFromPicker(true);
    };

    const applyCustomRange = () => {
        if (!fromDate || !toDate) return;

        let s = new Date(fromDate), e = new Date(toDate);
        if (s > e) [s, e] = [e, s];

        const label = `${fromDatej} | ${toDatej}`;
        setSelectedTimeRange(label);
        notifyParent(label);                  // ⬅️ notify parent

        applyRangeToFilter(s, e);
        setIsTimeDropdownOpen(false);
        setIsCustomOpen(false);
        setShowFromPicker(false);
        setShowToPicker(false);
    };

    const cancelCustomRange = () => {
        setIsCustomOpen(false);
        setShowFromPicker(false);
        setShowToPicker(false);
    };

    // init: apply default and notify parent of the initial label
    useEffect(() => {
        const range = getPredefinedRange(defaultRange);
        if (range) {
            applyRangeToFilter(range.start, range.end);
        }
        const initialLabel = t(`ranges.${defaultRange}`);
        setSelectedTimeRange(initialLabel);
        notifyParent(initialLabel); // only notifies when propagateToParent===true

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [defaultRange, i18n.language]);
    useEffect(() => {
        if (typeof timeRange === "string" && timeRange !== selectedTimeRange) {
            setSelectedTimeRange(timeRange);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [timeRange]);

    return (
        <div className={`flex items-center w370:flex-col b1115:justify-start ${isTextVisible ? "justify-between" : "justify-center"}`}>
            <div className="flex items-center w370:mb-1">
                <TimeIcon fill={isTextVisible ? "#c1c1c1" : "#FFC727"} />
                {isTextVisible && (
                    <span className={`font-IRANYekanBold ${isFA ? "mr-2" : "mx-2"} text-base text-black`}>
                        {t("pick.label")}
                    </span>
                )}
            </div>

            {isTextVisible && (
                <div className="relative">
                    {/* Button */}
                    <div
                        className={`border border-midGray rounded-[5px] min-w-[145px] w370:min-w-[164px] h-[35px] ${isFA ? "font-IRANYekanMedium mr-2" : "font-TimesNewRoman"} text-midGray px-[10px] flex items-center justify-between cursor-pointer bg-white`}
                        onClick={() => setIsTimeDropdownOpen(!isTimeDropdownOpen)}
                    >
                        <span>{selectedTimeRange}</span>
                        <FaCaretDown fill="#c1c1c1" />
                    </div>

                    {/* Dropdown */}
                    {isTimeDropdownOpen && (
                        <div className={`absolute left-0 mt-0 ${isFA ? "w-[220px] b1115:w-[146px]" : "w-[146px]"}  bg-white rounded-md shadow z-50`}>
                            <ul className="max-h-[240px] overflow-auto">
                                {["today", "yesterday", "last7", "last30", "custom"].map((key) => (
                                    <li
                                        key={key}
                                        onClick={() => handleTimeRangeSelect(key)}
                                        className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} ${isCustomOpen && key === "custom" ? "bg-gray-50" : ""}`}
                                    >
                                        {t(`ranges.${key}`)}
                                    </li>
                                ))}
                            </ul>

                            {/* Custom submenu */}
                            {isCustomOpen && (
                                <div className={`absolute  ${isFA ? "left-[calc(100%+8px)] top-0 b1115:right-[150px] b1115:top-[8px]" : "right-[150px] top-[8px]"}  w-[360px] sm:w-[180px] bg-white rounded-md shadow-xl z-50 p-4`}>
                                    <div className="font-IRANYekanBold text-gray-500 mb-2">{t("custom.title")}</div>
                                    <div className="flex items-center gap-3 sm:block">
                                        {/* From */}
                                        <div className="flex-1">
                                            <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">{t("custom.from")}</label>
                                            {
                                                defaultLanguage == "fa" ?
                                                    <DatePicker
                                                        show={showFromPicker}
                                                        calendar={persian}
                                                        locale={persian_fa}
                                                        // onChange={(d) => { if (d) { setFromDate(d.format("YYYY-MM-DD")); setShowFromPicker(false); setShowToPicker(true); } }}
                                                        onChange={(d) => {
                                                            if (d) {
                                                                const gregorianDate = d.toDate(); // 👉 JS Date in Gregorian
                                                                const formatted = gregorianDate.toISOString().slice(0, 10); // "2025-09-13"
                                                                setFromDatej(d.format("YYYY-MM-DD")); setFromDate(formatted); setShowFromPicker(false); setShowToPicker(true);
                                                            }
                                                        }}
                                                        inputAttributes={{ placeholder: t("custom.from") }}
                                                        inputClass="w-full h-[38px] border border-gray-300 rounded-md px-2 text-sm"
                                                    />
                                                    :
                                                    <DatePicker
                                                        show={showFromPicker}
                                                        onChange={(d) => { if (d) { setFromDate(d.format("YYYY-MM-DD")); setShowFromPicker(false); setShowToPicker(true); } }}
                                                        inputAttributes={{ placeholder: t("custom.from") }}
                                                        inputClass="w-full h-[38px] border border-gray-300 rounded-md px-2 text-sm"
                                                    />
                                            }

                                        </div>
                                        {/* To */}
                                        <div className="flex-1">
                                            <label className="block text-[12px] font-IRANYekanBold text-gray-500 mb-1">{t("custom.to")}</label>

                                            {
                                                defaultLanguage == "fa" ?
                                                    <DatePicker
                                                        show={showToPicker}
                                                        calendar={persian}
                                                        locale={persian_fa}
                                                        // onChange={(d) => { if (d) { setToDate(d.format("YYYY-MM-DD")); setShowToPicker(false); } }}
                                                        onChange={(d) => {
                                                            if (d) {
                                                                const gregorianDate = d.toDate(); // 👉 JS Date in Gregorian
                                                                const formatted = gregorianDate.toISOString().slice(0, 10); // "2025-09-13"
                                                                setToDatej(d.format("YYYY-MM-DD")); setToDate(formatted); setShowToPicker(false);
                                                            }
                                                        }}
                                                        inputAttributes={{ placeholder: t("custom.to") }}
                                                        inputClass="w-full h-[38px] border border-gray-300 rounded-md px-2 text-sm"
                                                    />
                                                    :
                                                    <DatePicker
                                                        show={showToPicker}
                                                        onChange={(d) => { if (d) { setToDate(d.format("YYYY-MM-DD")); setShowToPicker(false); } }}
                                                        inputAttributes={{ placeholder: t("custom.to") }}
                                                        inputClass="w-full h-[38px] border border-gray-300 rounded-md px-2 text-sm"
                                                    />
                                            }
                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-2 mt-4 sm:block sm:mx-auto">
                                        <button onClick={applyCustomRange} disabled={!fromDate || !toDate} className="px-3 py-1.5 rounded-md text-sm bg-mainColor text-white disabled:opacity-50">
                                            {t("custom.apply")}
                                        </button>
                                        <button onClick={cancelCustomRange} className="px-3 py-1.5 rounded-md text-sm bg-gray-200 text-gray-700">
                                            {t("custom.cancel")}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DateRangePicker;
