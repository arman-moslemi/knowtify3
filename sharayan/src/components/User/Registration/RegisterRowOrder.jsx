import CloseWhite from "../../../assets/icon/User/CloseWhite";
import TickWhite from "../../../assets/icon/User/TickWhite";
import { useTranslation } from "react-i18next";
import { defaultLanguage } from "../../../commons/inFormTypes";
const gradientByType = (type) => {
    switch (type) {
        case "bronze": return "bg-gradient-to-l from-bronze to-bronzs";
        case "silver": return "bg-gradient-to-l from-silvere to-silvers";
        case "gold": return "bg-gradient-to-l from-golde to-golds";
        case "diamond": return "bg-gradient-to-l from-diamonde to-diamonds";
        default: return "bg-gradient-to-l from-darkBlue to-bronzs";
    }
};
const RegisterRowOrder = (props) => {
    const { t, i18n } = useTranslation("registerTable");
    const isFA = (i18n.language || "fa").startsWith("fa");

    const type = props?.data?.title; // 👈 کلید ثابت
    const planClass = gradientByType(type);
    console.log("ROW DATA:", props?.data);

    const titleText = t(`plans.${type}`);
    const planKey = (props?.data?.title || "").trim(); // bronze/silver/gold

    const planTitle = t(`plans.${planKey}`, planKey);   // عنوان پلن
    const priceText = t(`prices.${planKey}`, "");       // قیمت مطابق زبان
    const billingMonthly = t("billing.monthly");
    const billingOrder = t("billing.order");
    return (
        <div className="w-full h-[1190px] rounded-[10px] bg-white shadow-row flex flex-col items-center">
            {/* <div className={` w-[154px] xs:w-[110px] relative h-[89px] rounded-[10px] flex justify-center items-center -mt-[18px] 
                ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                props?.data?.title === 'نقره‌ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                <p className="text-[30px] xs:text-[20px] font-IRANYekanExtra text-white">{props?.data?.title}</p>
                <div className=" w-4 h-4 bg-transparent right-0 -mb-[40.5px] shadow-4xl  absolute rounded-br-[12px]"></div>
                <div className=" w-4 h-4 bg-transparent left-0 -mb-[40.5px] shadow-4xl2  absolute rounded-bl-[12px]"></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 right-0 -skew-y-12 "></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 left-0 skew-y-12 "></div>
            </div> */}
            <div className={`w-[154px] minxl:w-[110px] xs:w-[110px] relative h-[89px] rounded-[10px] flex justify-center items-center -mt-[18px] ${planClass}`}>
                <p className={`${isFA ? "font-IRANYekanExtra" : "font-EnglishTitle"} text-[30px] minxl:text-[18px] xs:text-[20px] text-white`}>
                    {titleText}
                </p>
                <div className=" w-4 h-4 bg-transparent right-0 -mb-[40.5px] shadow-4xl absolute rounded-br-[12px]"></div>
                <div className=" w-4 h-4 bg-transparent left-0 -mb-[40.5px] shadow-4xl2 absolute rounded-bl-[12px]"></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 right-0 -skew-y-12 "></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 left-0 skew-y-12 "></div>
            </div>
            <div className="w-full">
                <div className="h-[70px] w-full mt-[15px] flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className={` text-[15px] xs:text-[18px] ${isFA ? "font-IRANYekanBold" : "font-EnglishFont"}`}>{props?.data?.topicNumber}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className={` text-[15px] xs:text-[18px] ${isFA ? "font-IRANYekanBold" : "font-EnglishFont"}`}>{props?.data?.keywordNumber}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className={` text-[15px] xs:text-[18px] ${isFA ? "font-IRANYekanBold" : "font-EnglishFont"}`}>{props?.data?.mentionNumber}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className={` text-[15px] xs:text-[18px] ${isFA ? "font-IRANYekanBold" : "font-EnglishFont"}`}>{props?.data?.reportNumber}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">

                    <p className={` text-[15px] xs:text-[18px] ${isFA ? "font-IRANYekanBold" : "font-EnglishFont"}`}> {props?.data?.mentionsUpdateTime}</p>

                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className={` text-[15px] xs:text-[18px] ${isFA ? "font-IRANYekanBold" : "font-EnglishFont"}`}>{props?.data?.chatbotAnswers}</p>
                </div>


                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${planClass} `}>
                        {props?.data?.chartAnalysis === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${planClass} `}>
                        {props?.data?.smartAnalysis === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${planClass} `}>
                        {props?.data?.platformFiltering === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${planClass} `}>
                        {props?.data?.dateFiltering === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${planClass} `}>
                        {props?.data?.sentimentFiltering === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                       ${planClass} `}>
                        {props?.data?.sentimentAnalysis === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                       ${planClass} `}>
                        {props?.data?.hashtagCloud === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${planClass} `}>
                        {props?.data?.wordCloud === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
${planClass} `}>
                        {props?.data?.competitorsComparison === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[70px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${planClass} `}>
                        {props?.data?.similarMentions === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${planClass} `}>
                        {props?.data?.intelligentPoll === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${planClass} `}>
                        {props?.data?.authorAnalysis === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center ">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                       ${planClass} `}>
                        {props?.data?.reportCustomization === true ? <TickWhite /> : <CloseWhite />}
                    </div>
                </div>

            </div>
            <button onClick={() => props?.setShowModal(true)} className={`w-[154px] xs:w-[110px] h-[87px] rounded-[10px] -mb-14 flex flex-col justify-center px-[5px] 
                
                 ${planClass}
                `}>
                <div className="flex w-full  items-center justify-between mb-2">
                    <p className="text-[18px] xs:text-[15px] font-IRANYekanExtra text-white">{t('labels.monthly')}</p>
                    <p className="text-[14px] xs:text-[13px] font-IRANYekanMedium text-white border-b-[1px] border-dashed pb-[1px]">{t('labels.order')}</p>
                </div>
                <div>
                    <p className={`${isFA ? "font-IRANYekanBold text-[18px]" : "font-EnglishFont text-[18px]"} xs:text-[15px] text-white  `}>{props?.data?.monthly_cost.toFixed(2) - 0.01} {t('purchase_modal.prices.currency_suffix')}</p>
                </div>
            </button>
        </div>
    )
}

export default RegisterRowOrder;
