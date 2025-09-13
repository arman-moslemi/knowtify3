import { ButtonMain } from "../../components";
import { useTranslation } from "react-i18next";
const SmallNews = (props,{rtl=true}) => {
    const { i18n } = useTranslation();
    const isEN = (i18n.language || "fa").startsWith("en");
    return(
        <div className={`flex items-center flex-row`}>
            <div className={`w-[60px] min-w-[60px]  c550:w-[50px] c550:h-[50px] c550:min-w-[50px]  h-[60px]  ${isEN ? "mr-[13px]" : "ml-[13px]" }`}>
                <ButtonMain rounded={"10px"}>
                    <div className="flex justify-center">{props.icon}</div>
                    </ButtonMain></div>
            <div className=" xs:w-[80%]">
                <p className={`text-[18px] xs:text-[15px] text-textColor ${isEN ? "font-EnglishTitle" : "font-IRANYekanExtra"} mb-[1px]`}>{props.title}</p>
                <p  className={`${
            props.textPx === "20px" ? "text-[18px] h800:text-[15px]" : "text-[15px]"
          } xs:text-[14px] text-textColor font-IRANYekanMedium ${
            isEN ? "text-left" : "text-right"
          }`}>{props.text}</p>
            </div>


        </div>
    )
}

export default SmallNews;