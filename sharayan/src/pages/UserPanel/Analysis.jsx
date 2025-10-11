

// ---------- Analysis.jsx (Parent) ----------
import React, { useEffect, useRef, useState } from "react";
import { AnalysisIcon, TimeIcon } from "../../assets/icon";
import { Emotions, Mentions, TagsBox, Writer, TrendingHashtags, WordCloudComponent, SourceBox, ReportFormat, AgeBox } from "../../components/Dashboard";
import { ButtonMain, MainModal } from "../../components";

import jsPDF from "jspdf";
import Cookies from "universal-cookie";
import html2canvas from "html2canvas";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { axiosReq } from "../../commons/axiosReq";
import { useTranslation } from "react-i18next";
import { defaultLanguage } from "../../commons/inFormTypes";

export default function Analysis() {
    const location = useLocation();
    const [userType, setUserType] = useState(null);
    const { t, i18n } = useTranslation("analytics");
    const isFA = (i18n.language || "fa").startsWith("fa"); // ⬅️ برای راست‌چین
    const [showEnterModal, setShowEnterModal] = useState(location?.state?.show ? true : false);
    const [showAnalysisModal, setShowAnalysisModal] = useState(false);
    const [compText, setCompText] = useState();

    useEffect(() => {
        const cookies = new Cookies();
        const type = cookies.get("type");
        setUserType(type);
        console.log("Cookie type:", type);
    }, []);

    // What to include in the report + optional logo
    const [reportSettings, setReportSettings] = useState({
        emotions: false,
        mentions: false,
        tags: false,
        writers: false,
        hashtags: false,
        wordcloud: false,
        logoDataUrl: null,
    });

    const [filters, setFilters] = useState({
        started_at: "",
        finished_at: "",
        sources: [],
        sentiment: [],
        tags: [],
        author_score_min: 0,
        author_score_max: 0,
        sort: "",
    });

    // A dedicated container for export (kept in DOM so styles apply)
    const exportRef = useRef(null);

    const exportReportPdf = async () => {
        if (!exportRef.current) return;
        // Ensure everything we want is visible before capture
        const node = exportRef.current;

        // High-DPI capture for crisp result
        const canvas = await html2canvas(node, { backgroundColor: "#ffffff", scale: 2, useCORS: true });
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
        const pageW = pdf.internal.pageSize.getWidth();
        const pageH = pdf.internal.pageSize.getHeight();

        const imgW = canvas.width; const imgH = canvas.height;
        const ratio = Math.min(pageW / imgW, pageH / imgH); // fit width by default
        const renderW = imgW * ratio;
        const renderH = imgH * ratio;

        // If one page is enough
        if (renderH <= pageH) {
            const x = (pageW - renderW) / 2; const y = (pageH - renderH) / 2;
            pdf.addImage(imgData, "PNG", x, y, renderW, renderH, undefined, "FAST");
            pdf.save("dashboard-report.pdf");
            return;
        }

        // Multipage: slice the tall image into page-height chunks
        const pageCanvas = document.createElement('canvas');
        const pageCtx = pageCanvas.getContext('2d');

        const scaledPageH = Math.floor(pageH / ratio); // amount of original pixels per PDF page
        let yOffset = 0;
        let pageIndex = 0;

        while (yOffset < imgH) {
            const sliceH = Math.min(scaledPageH, imgH - yOffset);
            pageCanvas.width = imgW;
            pageCanvas.height = sliceH;
            pageCtx.clearRect(0, 0, imgW, sliceH);
            pageCtx.drawImage(canvas, 0, yOffset, imgW, sliceH, 0, 0, imgW, sliceH);
            const sliceData = pageCanvas.toDataURL('image/png');

            if (pageIndex > 0) pdf.addPage();
            const drawW = imgW * ratio;
            const drawH = sliceH * ratio;
            const x = (pageW - drawW) / 2;
            const y = 0; // top
            pdf.addImage(sliceData, 'PNG', x, y, drawW, drawH, undefined, 'FAST');

            yOffset += sliceH;
            pageIndex += 1;
        }

        pdf.save('dashboard-report.pdf');
    };
    const detailModalFunction = async () => {
        try {
            const cookies = new Cookies();

            setCompText("")
            setShowAnalysisModal(true)
            const res = await axiosReq("analysis/text/" + cookies.get("projectId"), "get");
            if (res?.status === 200) {

                const parsedData = res.data?.alert_analysis;
                setCompText(parsedData)

            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    }
    return (
        <>
            <div className="w-[100%] bg-none px-5 h-[40px] flex justify-between items-center ">
                <div className="flex md:mb-6 items-center">
                    <AnalysisIcon fill="#2E3F59" width="30px" height="30px" />
                    <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"}`}>
                        {t('title0')}
                    </span>
                    <span className="font-IRANYekanExtra text-mainColor text-[15px] mr-[10px]">
                    </span>
                    <span className="font-IRANYekanExtra text-secondColor mx-2"></span>
                    <span className="font-IRANYekanExtra text-mainColor text-[15px]">
                    </span>
                </div>
                <div className="flex">
                    <div className="w-[110px] h-[40px] flex justify-between md:mx-auto xs:mt-5 mx-5 md:mr-5">

                        <ButtonMain btFunction={() => setShowEnterModal(true)} className="w-[90px] h-[40px] md:mx-auto xs:mt-5">
                            {t("modal.reportButton")}
                        </ButtonMain>
                    </div>
                    <div className="w-[90px] h-[40px] flex justify-between xs:mt-5  ">

                        <ButtonMain btFunction={() => detailModalFunction()} className="w-full h-[40px] mx-5 md:mx-auto xs:mt-5">
                            {t("modal.analysis")}
                        </ButtonMain>
                    </div>
                </div>
            </div>


            {/* Visible dashboard (your existing layout) */}
            <div className="p-5">
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-5 mb-5">
                    <div className="col-span-1 bg-white rounded-xl"><Emotions /></div>
                    <div className="col-span-1 bg-white rounded-xl"><Mentions /></div>
                </div>
                <div className="grid grid-cols-6 b1115:grid-cols-1 gap-5 mb-5">
                    <div className="col-span-2 bg-white rounded-xl"> <AgeBox /></div>
                    <div className="col-span-2 bg-white rounded-xl"><TagsBox /></div>
                    <div className="col-span-2 bg-white rounded-xl"><SourceBox /></div>
                </div>
                {userType === 'bronze' ? null : <div className="grid grid-cols-1 gap-5 mb-5"><div className="col-span-1 bg-white rounded-xl"><Writer /></div></div>}
                <div className="grid grid-cols-1 gap-5 mb-5"><div className="col-span-1 bg-white rounded-xl"><TrendingHashtags /></div></div>
                <div className="grid grid-cols-1 gap-5 mb-5"><div className="col-span-1 bg-white rounded-xl"><WordCloudComponent /></div></div>
            </div>

            {/* Hidden export document (what goes into PDF). Keep it mounted to ensure styles load. */}
            <div ref={exportRef} style={{ position: 'fixed', left: -99999, top: -99999, width: 794, padding: 24, background: '#fff' }}>
                {/* A4 width at 96dpi ≈ 794px; adjust as needed. */}
                <ReportHeader logo={reportSettings.logoDataUrl} filters={filters} />

                <SectionGrid>
                    {reportSettings.emotions && <Card><Emotions /></Card>}
                    {reportSettings.mentions && <Card><Mentions /></Card>}
                    {reportSettings.tags && <Card><TagsBox /></Card>}
                    {/* Include SourceBox if you want it in the exported report as well: */}
                    <Card><SourceBox /></Card>
                    {reportSettings.writers && <Card><Writer /></Card>}
                    {reportSettings.hashtags && <Card><TrendingHashtags /></Card>}
                    {reportSettings.wordcloud && <Card><WordCloudComponent /></Card>}
                </SectionGrid>

                <ReportFooter />
            </div>

            {showEnterModal && (
                <MainModal w={"40%"} title={t('report.report')} buttonName={null} setShowModal={setShowEnterModal}>
                    <ReportFormat
                        settings={reportSettings}
                        onChange={setReportSettings}
                        filters={filters}
                        setFilters={setFilters}
                        onGenerate={exportReportPdf}
                        onClose={() => setShowEnterModal(false)}
                        t={t}
                    />
                </MainModal>
            )}
            {
                showAnalysisModal ?
                    <MainModal w={'60%'} title={"Analysis"} setShowModal={setShowAnalysisModal} modalFunction={detailModalFunction}>
                     <div className="h-[350px] overflow-y-scroll">
                     <p className={`py-2 px-2 ${defaultLanguage == "fa" ? "font-IRANYekanMedium" : "font-EnglishFont"} text-[14px] border-t-[1px] border-borderGray text-justify leading-7 mb-2 `}>{compText}
                     </p>
                     </div>
                     </MainModal>
                    :
                    null
            }
        </>
    );
}

function ReportHeader({ logo, filters }) {
    const { t, i18n } = useTranslation("analytics");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const range = (filters.started_at && filters.finished_at) ? `${filters.started_at} تا ${filters.finished_at}` : '';
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
                <h1 style={{ fontSize: 18, margin: 0 }}>{t('report.title')}</h1>
                {range && <div style={{ fontSize: 12, color: '#666' }}>{range}</div>}
            </div>
            {logo && <img src={logo} alt="logo" style={{ height: 40, objectFit: 'contain' }} />}
        </div>
    );
}

function ReportFooter() {
    // return (
    //     // <div style={{ marginTop: 16, fontSize: 10, color: '#888', textAlign: 'center' }}>ساخته شده توسط داشبورد شما</div>
    // );
}

function SectionGrid({ children }) {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
            {children}
        </div>
    );
}
function Card({ children }) {
    return (
        <div style={{ background: '#fff', borderRadius: 8, boxShadow: '0 1px 4px rgba(0,0,0,0.08)', padding: 12 }}>
            {children}
        </div>
    );
}

