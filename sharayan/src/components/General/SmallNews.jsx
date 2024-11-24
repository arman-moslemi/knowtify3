import { ButtonMain } from "../../components";

const SmallNews = (props) => {
    return(
        <div className="flex items-center">
            <div className="w-[60px] h-[60px] ml-[13px]"><ButtonMain rounded={"10px"}><div className="flex justify-center">{props.icon}</div></ButtonMain></div>
            <div>
                <p className="text-[20px] text-textColor font-IRANYekanExtra mb-[1px]">{props.title}</p>
                <p className={` ${props.textPx === '20px' ? "text-[20px]" : "text-[15px]"} text-textColor font-IRANYekanMedium `}>{props.text}</p>
            </div>


        </div>
    )
}

export default SmallNews;