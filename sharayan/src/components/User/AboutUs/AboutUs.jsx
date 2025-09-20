import LogoBig from "../../../assets/img/knowtifyLogo.png";
import Thing11 from "../../../assets/icon/User/Thing11";
import { useTranslation } from "react-i18next";
const AboutUs = () =>{
    const { t, i18n } = useTranslation("contact");
    const isFA = (i18n.language || "fa").startsWith("fa");
    return(
        <div className="w-[70%] md:w-[95%] mx-auto pt-[108px] md:pt-[50px] pb-[103px] md:pb-[50px]">
            <div className="px-[48px] md:px-[28px] pt-[55px] pb-[165px] md:pb-[50px] shadow-yellowShadow rounded-[50px] flex flex-col items-center">

                <img src={LogoBig} className="w-[310px] md:w-[50%]" alt="logo"/>
                <div className="flex h-[90px] items-center pr-28 xl:pr-14 xl:xs:pr-7">
                    <p className={`${isFA ? "font-IRANYekanExtra": "font-EnglishTitle"} text-[40px] md:text-[28px] md:xs:text-[22px] text-textYellow ml-5`}>{t('about.title')}</p>
                    <div className="h-full flex xl:hidden items-start"><Thing11/></div>
                </div>
                <p className="font-IRANYekanBold text-center leading-9 mt-[34px] text-[15px] xs:text-[13px]">
                {t('about.body')}
                </p>                 

            </div>

        </div>
    )
}

export default AboutUs;