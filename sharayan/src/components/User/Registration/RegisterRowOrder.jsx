import CloseWhite from "../../../assets/icon/User/CloseWhite";
import TickWhite from "../../../assets/icon/User/TickWhite";

const RegisterRowOrder = (props) => {
    
    return(
        <div className="w-full h-[1080px] rounded-[10px] bg-white shadow-row flex flex-col items-center">
            <div className={` w-[154px] relative h-[89px] rounded-[10px] flex justify-center items-center -mt-[18px] 
                ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                <p className="text-[30px] font-IRANYekanExtra text-white">{props.title}</p>
                <div className=" w-4 h-4 bg-transparent right-0 -mb-[40.5px] shadow-4xl  absolute rounded-br-[12px]"></div>
                <div className=" w-4 h-4 bg-transparent left-0 -mb-[40.5px] shadow-4xl2  absolute rounded-bl-[12px]"></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 right-0 -skew-y-12 "></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 left-0 skew-y-12 "></div>
            </div>
            <div className="w-full">
                <div className="h-[70px] w-full mt-[20px] flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className="font-IRANYekanBold text-[25px]">{props.numberOfContents}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className="font-IRANYekanBold text-[25px]">{props.numberOfReports}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className="font-IRANYekanBold text-[25px]">{props.numberOfKeywords}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className="font-IRANYekanBold text-[25px]">{props.numberOfTopics}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    {props.updateTime === 0 ?
                    <p className="font-IRANYekanBold text-[25px]">لحظه ای</p>
                    : 
                    <p className="font-IRANYekanBold text-[25px]">هر {props.updateTime} ساعت</p>
                    }    
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.comparisonWithCompetitors === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.hashtagAnalysis === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.sentimentAnalysis === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.bigWords === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.similarComments === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.influencerAnalysis === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.locationAnalysis === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.personalization === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[70px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.marketResponseWithAI === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.filterByPlatformAndDate === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.filterByEmotionType === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full mb-5 flex justify-center items-center ">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props.filterByLocationAndGender === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
            </div>
            <button onClick={() => props.setShowModal(true)} className={ `w-[154px] h-[87px] rounded-[10px] -mb-14 flex flex-col justify-center px-[5px] 
                ${props.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                    props.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                    props.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                    props.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                    "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                <div className="flex w-full items-center justify-between mb-2">
                    <p className="text-[20px] font-IRANYekanExtra text-white">ماهیانه</p>
                    <p className="text-[15px] font-IRANYekanMedium text-white border-b-[1px] border-dashed pb-[1px]">سفارش</p>
                </div>
                <div>
                    <p className="text-[20px] font-IRANYekanExtra text-white">{props.monthlyPrice} تومان</p>
                </div>
            </button>
        </div>
    )
}

export default RegisterRowOrder;
