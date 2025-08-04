import { ButtonMain } from "../../components";

const SmallNews = (props) => {
    return(
        <div className="flex items-center">
            <div className="w-[60px] c550:w-[50px] c550:xs:w-[19%] h-[60px] xs:h-[70px] ml-[13px]"><ButtonMain rounded={"10px"}><div className="flex justify-center">{props.icon}</div></ButtonMain></div>
            <div className="xs:w-[80%]">
                <p className="text-[20px] xs:text-[15px] text-textColor font-IRANYekanExtra mb-[1px]">{props.title}</p>
                <p className={` ${props.textPx === '20px' ? "text-[20px] h800:text-[15px]" : "text-[15px]"} xs:text-[14px]  text-textColor font-IRANYekanMedium `}>{props.text}</p>
            </div>


        </div>
    )
}

export default SmallNews;