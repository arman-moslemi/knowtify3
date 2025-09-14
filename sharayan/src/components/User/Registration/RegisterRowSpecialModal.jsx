import { InputWithIcon } from "../../General";
import { FaMobileAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next";
const RegisterRowSpecialModal = (props) => {
    const { t, i18n } = useTranslation("registerTable");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
    return(
        <div className="pt-[6px] pb-[30px]">
            <p className="font-IRANYekanMedium text-[13px] text-textGray">
                {t('modals.description')}
                
                </p>
            <div className="mt-[18px]">
                <div className="flex mb-[6px]">
                    <p className="font-IRANYekanExtra text-[13px] ml-[2px]">{t('modals.phone')}</p>
                    <p className="font-IRANYekanExtra text-[13px] text-redBg">*</p>
                </div>
                <InputWithIcon icon={<FaMobileAlt color="#CED6E3" size={20} />} rtl={isFA}/>
            </div>
            
        </div>
    )
}

export default RegisterRowSpecialModal;