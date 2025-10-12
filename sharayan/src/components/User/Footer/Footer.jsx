import Logo from "../../../assets/img/knowtifyWhite.png"
import Headphones from "../../../assets/icon/User/Headphones";
import Email from "../../../assets/icon/User/Email";
import Loc from "../../../assets/icon/User/Loc";
import pic from "../../../assets/img/logo5.png";
import { useTranslation } from "react-i18next";
import { defaultLanguage } from "../../../commons/inFormTypes";

const Footer = () => {
    const { t, i18n } = useTranslation("footer");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";


    return (
        <div dir={dir} className="w-full  bg-secondColor z-1000 bg-hero-pattern bg-no-repeat bg-center flex flex-wrap justify-between pt-[57px] pb-[55px] pl-[60px] pr-[65px] c550:pl-[25px] c550:pr-[25px]">
            <div className="pt-2 mt-8 ml-8">
                <p className={`text-[20px] ${isFA ? "font-IRANYekanExtra" : "font-EnglishTitle"} text-mainWhite mb-4`}>{t('contact.title')}</p>
                <div className="flex mb-3">
                    <Headphones />
                    <p className={`text-[15px] text-mainWhite  ${isFA ? "mr-[10px] font-IRANYekanMedium" : "ml-[10px] font-EnglishFont"}`}>{t('contact.phone')} </p>
                </div>
                <div className="flex mb-3">
                    <Email />
                    <p className={`text-[15px] text-mainWhite font-IRANYekanMedium ${isFA ? "mr-[10px]" : "ml-[10px]"}`}>{t('contact.email')}</p>
                </div>
                <div className="flex mb-3">
                    <Loc />
                    <p className={`text-[15px] text-mainWhite font-IRANYekanMedium ${isFA ? "mr-[10px]" : "ml-[15px]"}`}>{t('contact.address')}</p>
                </div>
            </div>

            <div className="flex flex-col pt-2 mt-8 ml-8">

                <p className={`text-[20px] text-mainWhite ${isFA ? "font-IRANYekanExtra" : "font-EnglishTitle"} mb-[18px]`}>{t('links.title')}</p>
                <div className="flex flex-col items-center">
                    <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="/contactUs">{t('links.label1')}</a>
                    <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="/aboutUs">{t('links.label2')}</a>
                    <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="/registration">{t('links.label3')}</a>


                </div>
            </div>
            <div className="mt-8">
                <div className="flex items-center mb-3">
                    <img src={Logo} alt="" className="w-[120px]" />

                </div>
                <p className={`${isFA ? "text-[18px]" : "text-[15px] font-medium"}text-[18px] xs:text-[15px] text-mainWhite font-IRANYekanMedium w-[380px] c550:w-auto text-justify mb-5`}>
                    {t('brand.paragraph')}
                </p>
                {/* <div className="flex">
                
                    <div className="ml-[10px]"><Insta/></div>
                    <div className="ml-[10px]"><Tele/></div>
                    <div><Linkedin/></div>
                </div> */}
            </div>
            {
                defaultLanguage == "fa" ?
                    <a referrerpolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=649213&Code=OWtipXmeqV2CfknPwHEXcNgbw27nIqC5' rel="noreferrer">
                        {/* <img referrerpolicy='origin' src='https://trustseal.enamad.ir/logo.aspx?id=649213&Code=OWtipXmeqV2CfknPwHEXcNgbw27nIqC5' alt="Remote" style='cursor:pointer' code='OWtipXmeqV2CfknPwHEXcNgbw27nIqC5' /> */}
                        <img src={pic} alt="img" />
                    </a>
                    :
                    null
            }
        </div>
    )
}

export default Footer;