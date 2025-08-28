import CloseWhite from "../../../assets/icon/User/CloseWhite";
import TickWhite from "../../../assets/icon/User/TickWhite";

const RegisterRowOrder = (props) => {
    console.log(3333)

    console.log(props?.data?.data)
    return(
        <div className="w-full h-[1190px] rounded-[10px] bg-white shadow-row flex flex-col items-center">
            <div className={` w-[154px] xs:w-[110px] relative h-[89px] rounded-[10px] flex justify-center items-center -mt-[18px] 
                ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                <p className="text-[30px] xs:text-[20px] font-IRANYekanExtra text-white">{props?.data?.title}</p>
                <div className=" w-4 h-4 bg-transparent right-0 -mb-[40.5px] shadow-4xl  absolute rounded-br-[12px]"></div>
                <div className=" w-4 h-4 bg-transparent left-0 -mb-[40.5px] shadow-4xl2  absolute rounded-bl-[12px]"></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 right-0 -skew-y-12 "></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 left-0 skew-y-12 "></div>
            </div>
            <div className="w-full">
                <div className="h-[70px] w-full mt-[20px] flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className="font-IRANYekanBold text-[25px] xs:text-[18px]">{props?.data?.numberOfContents}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className="font-IRANYekanBold text-[25px] xs:text-[18px]">{props?.data?.numberOfReports}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className="font-IRANYekanBold text-[25px] xs:text-[18px] ">{props?.data?.numberOfKeywords}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className="font-IRANYekanBold text-[25px] xs:text-[18px]">{props?.data?.numberOfTopics}</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                   
                    <p className="font-IRANYekanBold text-[25px] xs:text-[16px]"> {props?.data?.updateTime}</p>
                       
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className="font-IRANYekanBold text-[25px] xs:text-[18px]">{props?.data?.chatbot}</p>
                </div>
              
                {/* <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                   
                      
                        <p className="font-IRANYekanBold text-[25px] xs:text-[16px]">{props?.data?.comparisonWithCompetitors}</p>
                 
                </div> */}
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.comparisonWithCompetitors === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.sentimentAnalysis === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.bigWords === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.similarComments === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.influencerAnalysis === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.locationAnalysis === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.personalization === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[70px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.marketResponseWithAI === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.smartAnalys === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.filterByPlatformAndDate === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.filterByEmotionType === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full mb-5 flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.filterByLocationAndGender === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
                <div className="h-[53px] w-full mb-5 flex justify-center items-center ">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center 
                        ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                            props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                            props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                            props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                            "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                        {props?.data?.report === true ? <TickWhite/> : <CloseWhite/> }
                    </div>
                </div>
            </div>
            <button onClick={() => props?.setShowModal(true)} className={ `w-[154px] xs:w-[110px] h-[87px] rounded-[10px] -mb-14 flex flex-col justify-center px-[5px] 
                ${props?.data?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                    props?.data?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                    props?.data?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                    props?.data?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                    "bg-gradient-to-l from-darkBlue to-bronzs"} `}>
                <div className="flex w-full  items-center justify-between mb-2">
                    <p className="text-[18px] xs:text-[15px] font-IRANYekanExtra text-white">ماهیانه</p>
                    <p className="text-[14px] xs:text-[13px] font-IRANYekanMedium text-white border-b-[1px] border-dashed pb-[1px]">سفارش</p>
                </div>
                <div>
                    <p className="text-[18px] xs:text-[15px] font-IRANYekanExtra text-white">{props?.data?.monthlyPrice} تومان</p>
                </div>
            </button>
        </div>
    )
}

export default RegisterRowOrder;
