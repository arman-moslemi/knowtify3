import MainTopPic from "../../../assets/icon/User/MainTopPic";
import { SmallNews } from "../../../components";
import Hashtag from "../../../assets/icon/User/Hashtag";
import AnalysMsg from "../../../assets/icon/User/AnalysMsg";
import Diagram from "../../../assets/icon/User/Diagram";
import Sentiment from "../../../assets/icon/User/Sentiment";
import Chatbot from "../../../assets/icon/User/Chatbot";
import Icon1 from "../../../assets/icon/User/MainTopIcon1";
import Icon2 from "../../../assets/icon/User/MainTopIcon2";

import { useTranslation } from "react-i18next";
const MainTop = () => {
    const { t, i18n } = useTranslation("mainTop");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
    return (
        <div className="pt-[57px] px-[78px] pb-[100px] h800:pb-[60px] md:pt-[40px] md:px-[30px] ">
            <div className="hidden xl:flex flex-col items-center mx-[60px] mb-12 h800:mb-7 h800:mx-1">
                <p className={`text-[30px] md:text-[22px] md:xs:text-[18px] text-textColor ${isFA ? "font-IRANYekanExtra" : "font-EnglishTitle"} mb-[24px] text-center`}>{t('hero_title')}</p>
                <div className=" xs:hidden "><MainTopPic size={'438'} /></div>
                <div className=" hidden xs:flex "><MainTopPic size={'300'} /></div>
            </div>
            <div dir={dir} className="grid grid-cols-3 h800:flex-col  items-center justify-center">
                <div className={`col-span-1 xl:col-span-3 ${isFA ? "xl:ml-12" : ""}  h800:ml-0 h800:mb-8 `}>
                    <div className="mb-[33px]"><SmallNews id="div1" name="name1" icon={<AnalysMsg id="div11" name="name11" />} text={t("cards.monitoring.text")} title={t("cards.monitoring.title")} /></div>
                    <div><SmallNews id="div2" name="name2" icon={<Sentiment id="div22" name="name22" />} text={t("cards.sentiment.text")} title={t("cards.sentiment.title")} /></div>
                </div>
                <div className="col-span-1 flex xl:hidden flex-col items-center">
                    <p className={`${isFA ? "font-IRANYekanExtra text-[30px]" : "font-EnglishTitle text-[35px]"} text-nowrap text-textColor  mb-[24px] `}>{t('hero_title')}</p>
                    <MainTopPic />
                </div>
                <div className="col-span-1 xl:col-span-3 xl:mt-[33px] md:mt-6 ">
                    <div className="mb-[33px]"><SmallNews id="div3" name="name3" icon={<Chatbot id="div33" name="name33" />} title={t("cards.chatbot.title")} text={t("cards.chatbot.text")} /></div>
                    <div><SmallNews id="div4" name="name4" icon={<Diagram id="div44" name="name44" />} text={t("cards.compare.text")} title={t("cards.compare.title")} /></div>
                </div>
            </div>

            <div className={`absolute ${isFA ? "" : "hidden"} top-[200px] left-[28%] 2xl:left-[24%] e1440:left-[22%] xl:hidden `}><Icon1 /></div>
            <div className={`absolute ${isFA ? "" : "hidden"} top-[530px] right-[29%] 2xl:right-[25%] xl:hidden`}><Icon2 /></div>

        </div>
    )
}

export default MainTop;