import { InputWithIcon } from "../../General";
import { FaMobileAlt } from "react-icons/fa";

const RegisterRowSpecialModal = (props) => {
    return(
        <div className="pt-[6px] pb-[30px]">
            <p className="font-IRANYekanMedium text-[13px] text-textGray">جهت هماهنگی های بیشتر شماره تماس خود را وارد کنید.</p>
            <div className="mt-[18px]">
                <div className="flex mb-[6px]">
                    <p className="font-IRANYekanExtra text-[13px] ml-[2px]">شماره تماس</p>
                    <p className="font-IRANYekanExtra text-[13px] text-redBg">*</p>
                </div>
                <InputWithIcon icon={<FaMobileAlt color="#CED6E3" size={20} />}/>
            </div>
            
        </div>
    )
}

export default RegisterRowSpecialModal;