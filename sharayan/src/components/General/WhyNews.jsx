
import { useTranslation } from "react-i18next";
const WhyNews = (props) => {
    const { i18n } = useTranslation();
    const isEN = (i18n.language || "fa").startsWith("en");

    return (
        <div className="w-full h-[320px] rounded-[10px] bg-white shadow-box pt-[27px] pb-[20px] px-[18px]">
            <div className="mb-[28px] flex justify-center">{props.icon}</div>
            <p className={`text-[20px] flex items-center justify-center ${isEN ? "font-EnglishTitle" : "font-IRANYekanExtra" } text-center h-[55px] mb-[21px]`}>{props.title}</p>
            <p className="text-[15px] font-IRANYekanMedium text-center">{props.text}</p>
        </div>
    )
}

export default WhyNews;