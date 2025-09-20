// ---------- ReportFormat.jsx (Modal Content) ----------
import React, { useState } from "react";
import { PdfIcon, EmotionIcon, MentionsIcon, TagsIcon, GroupIcon, HashtagIcon, CloudIcon, ImgIcon } from "../../../assets/icon";
import DateRangePicker from "../All/DateRangePicker";

/**
 * Props:
 *  - settings: { emotions, mentions, tags, writers, hashtags, wordcloud, logoDataUrl }
 *  - filters, setFilters (for DateRangePicker)
 *  - onChange(nextSettings)
 *  - onGenerate()  // triggers parent's export
 *  - onClose()
 */
export default function ReportFormat({ settings, onChange, filters, setFilters, onGenerate, onClose }) {
    const [imagePreview, setImagePreview] = useState(settings?.logoDataUrl || null);

    const handleToggle = (key) => onChange({ ...settings, [key]: !settings[key] });

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (!file) return;
        const valid = ["image/jpeg", "image/png", "image/svg+xml"].includes(file.type);
        if (!valid) { alert("فرمت مجاز: jpg, png, svg"); return; }
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview(reader.result);
            onChange({ ...settings, logoDataUrl: reader.result });
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="bg-white rounded-xl mt-5">
            <div className="flex items-center justify-between px-5 py-3 border-b border-dashed border-gray-200">
                <div className="flex items-center gap-3">
                    <PdfIcon fill="#c1c1c1" height="25" width="20" />
                    <div className="flex flex-col">
                        <span className="pageTitle">گزارش فرمت PDF</span>
                        <span className="text-xs text-gray-500 font-IRANYekanBold">گزارش خود را شخصی سازی کنید.</span>
                    </div>
                </div>
                {/* <DateRangePicker filters={filters} setFilters={setFilters} /> */}
            </div>

            {/* Toggles */}
            <div className="p-5 grid grid-cols-2 sm:grid-cols-1 gap-4 border-b border-dashed border-gray-200">
                <ToggleRow icon={<EmotionIcon fill="#c1c1c1" height="25" width="25" />} label="احساسات" checked={!!settings.emotions} onChange={() => handleToggle('emotions')} />
                <ToggleRow icon={<MentionsIcon fill="#c1c1c1" height="25" width="25" />} label="منشن ها" checked={!!settings.mentions} onChange={() => handleToggle('mentions')} />
                <ToggleRow icon={<TagsIcon fill="#c1c1c1" height="25" width="25" />} label="تگ ها" checked={!!settings.tags} onChange={() => handleToggle('tags')} />
                <ToggleRow icon={<GroupIcon fill="#c1c1c1" height="25" width="25" />} label="تولیدکنندگان محتوا" checked={!!settings.writers} onChange={() => handleToggle('writers')} />
                <ToggleRow icon={<HashtagIcon fill="#c1c1c1" height="25" width="25" />} label="هشتگ های ترند شده" checked={!!settings.hashtags} onChange={() => handleToggle('hashtags')} />
                <ToggleRow icon={<CloudIcon fill="#c1c1c1" height="25" width="25" />} label="ابرکلمات" checked={!!settings.wordcloud} onChange={() => handleToggle('wordcloud')} />
            </div>

            {/* Logo uploader */}
            <div className="grid grid-cols-2 sm:grid-cols-1 items-center p-5 gap-6 pb-8">
                <div className="flex items-center gap-3">
                    <ImgIcon />
                    <div className="flex flex-col">
                        <span className="font-IRANYekanExtra text-sm text-secondColor">بارگذاری لوگو</span>
                        <span className="text-xs text-gray-500 font-IRANYekanBold mt-1">می‌توانید لوگو سازمان خود را برای نمایش در گزارش انتخاب کنید.</span>
                    </div>
                </div>
                <div className="justify-self-end">
                    <div className="hover:cursor-pointer flex flex-col justify-center items-center w-[270px] h-[150px] border border-dashed border-[#c1c1c1] rounded-md p-4 relative"
                        onClick={() => document.getElementById("fileUpload").click()}>
                        <input id="fileUpload" type="file" accept=".jpg,.png,.svg" onChange={handleImageUpload} className="hidden" />
                        {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="absolute top-0 left-0 w-full h-full object-contain rounded-md" />
                        ) : (
                            <>
                                <ImgIcon />
                                <span className="text-center text-xs font-IRANYekanBold text-gray-500 mt-3">لوگوی خود را انتخاب کنید</span>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 px-5 pb-5">
                <button onClick={onClose} className="px-4 py-2 rounded-md border text-sm">بستن</button>
                <button onClick={onGenerate} className="px-4 py-2 rounded-md bg-mainColor text-white text-sm">ایجاد گزارش</button>
            </div>
        </div>
    );
}


function ToggleRow({ icon, label, checked, onChange }) {
    return (
        <div className="col-span-1 shadow-grid-shadow p-3 rounded-md flex justify-between items-center">
            <div className="flex items-center gap-3">
                {icon}
                <span className="font-IRANYekanExtra text-sm text-secondColor">{label}</span>
            </div>
            <label className="inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={checked} onChange={onChange} />
                <div className="relative w-11 h-6 bg-[#e9e9e9] rounded-full peer-checked:bg-mainColor after:content-[''] after:absolute after:top-[4px] after:start-[7px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full" />
            </label>
        </div>
    );
}

