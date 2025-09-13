import { useTranslation } from "react-i18next";
const RegisterRowTitle = (props) => {
    const { i18n } = useTranslation();
  const isEN = (i18n.language || "fa").startsWith("en");
    return(
        <div className="flex justify-start items-center pb-[34px] minxl:pb-[32px] minxl:xs:pb-[33px] ">
            <div className="w-auto ml-[13px] flex justify-start items-center">
            <div className="w-[19px] min-w-[19px] h-[7px] bg-mainColor rounded-[50px] shadow-small"></div>
            <div className={`w-[7px] min-w-[7px] h-[7px] bg-mainColor rounded-full shadow-small mx-[2px] `}></div>
            </div>
            <p className={`font-IRANYekanExtra  md:text-[14px] ${isEN ? "ml-2" : ""} md:xs:text-[12px] text-[16px] leading-5`}>{props.children}</p>

        </div>
    )
}

export default RegisterRowTitle;