import StarBig from "../../../assets/icon/User/StarBig";
import StarSmall from "../../../assets/icon/User/StarSmall";
import Thing1 from "../../../assets/icon/User/Thing1";
import {ContactUsBox} from "../../../components";
import { FaMobileAlt } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";
import { IoIosMailOpen } from "react-icons/io";
import { PiMapPinLineFill } from "react-icons/pi";
import { useTranslation } from "react-i18next";


const ContactUs = () =>{
    const { t, i18n } = useTranslation("contact");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const boxes = t("boxes", { returnObjects: true });
    return(
        <div className="pt-[138px] bg-ThingPic5-bg bg-no-repeat relative bg-[right_bottom_7rem]">
            <div className="w-full h-[140px] flex justify-center">
                <div className="h-full flex u390:hidden justify-center items-start"><StarBig/></div>
                <div className="h-full flex justify-center items-end pr-[15px] pb-[30px]">
                    <p className={`${isFA ? "font-IRANYekanExtra" : "font-EnglishTitle"} text-[40px] text-textYellow`}>{t("page_title")}</p>
                </div>
                <div className="h-full flex flex-col justify-end items-start pr-[22px] ">
                    <div className="mb-2 u390:hidden"><StarSmall/></div>
                    <div className="u390:hidden"><Thing1/></div>
                </div>
            </div>
            <div className="flex flex-wrap pt-[21px] pb-[255px] sm:pb-[100px] px-[75px] sm:px-[20px] justify-center">
                <div className="w-[23.5%] xl:w-[49%] xl:sm:w-[100%] ml-[1.5%] xl:ml-[2%] xl:sm:ml-0"><ContactUsBox title={t('boxes.phone.title')} text1={t('boxes.phone.text1')}  icon={<BiSolidPhoneCall color="#2E3F59" size={55} />}/></div>
                <div className="w-[23.5%] xl:w-[49%] xl:sm:w-[100%] ml-[1.5%] xl:ml-0"><ContactUsBox title={t('boxes.email.title')} text1={t('boxes.email.text1')}  icon={<IoIosMailOpen color="#2E3F59" size={55} />}/></div>
                <div className="w-[23.5%] xl:w-[49%] xl:sm:w-[100%] ml-[1.5%] xl:ml-[2%] xl:sm:ml-0"><ContactUsBox title={t('boxes.address.title')} text1={t('boxes.address.text1')} text2={""} icon={<PiMapPinLineFill color="#2E3F59" size={55} />}/></div>
                <div className="w-[23.5%] xl:w-[49%] xl:sm:w-[100%]"><ContactUsBox title={t('boxes.mobile.title')} text1={t('boxes.mobile.text1')}  icon={<FaMobileAlt color="#2E3F59" size={55} />}/></div>
            </div> 
        </div>
    )
}

export default ContactUs;