import { useTranslation } from "react-i18next";
const ContactUsBox = (props) =>{
    const { i18n } = useTranslation();
    const isEN = (i18n.language || "fa").startsWith("en");
    return(
        <div className=" bg-white mb-3 h-[274px] shadow-3xl rounded-[15px] flex flex-col items-center py-[30px] px-[15px]">
            {props.icon}
            <p className="font-IRANYekanExtra text-[25px] my-[30px]">{props.title}</p>
            <div className="w-[230px] flex flex-col items-center">
                <p className={`${isEN ? "font-EnglishFont" : "font-IRANYekanMedium" } text-[18px] text-center`}>{props.text1}</p>
                <p className="font-IRANYekanMedium text-[18px] text-center">{props.text2}</p>
            </div>
        </div>
    )
}

export default ContactUsBox;