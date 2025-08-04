import { FaUsers } from "react-icons/fa";
import { useState } from 'react';
import TickWhite from "../../../assets/icon/User/TickWhite";
import CloseWhite from "../../../assets/icon/User/CloseWhite";
import {ButtonMain, TableMain, RegisterRowTitles, InputWithIcon, MainModal, EditSubscriptionEnterModal} from "../../../components";
const SpecialSubscriptionRequestInfo = (props) => {

    const [showEnterModal, setShowEnterModal] = useState(false);
    
    const enterModalFunction = () => {
        setShowEnterModal(false);
    }

    
    return(
        <div className="px-5 xs:px-2">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">اطلاعات درخواست اشتراک ویژه</p>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction={Function} ><p className="text-[15px] font-IRANYekanExtra">ارسال</p></ButtonMain>
                    </div>
                    

                </div>
                <div className="pt-[40px] b1115:flex-col px-[45px] sm:px-[5px] pb-[60px] flex ">
                    <div className="flex ">
                    <div className="mt-[105px] w-[330px] ml-[35px] sm:ml-2"><RegisterRowTitles/></div>
                    <div>
                    <div className="w-[190px] xs:w-[150px] xs:y408:w-[135px] h-[1060px] rounded-[10px] bg-white shadow-row flex flex-col items-center">
            <div className={` w-[154px] relative h-[89px] rounded-[10px] flex justify-center items-center -mt-[18px] bg-gradient-to-l from-speciale to-specials`}>
                <p className="text-[30px] font-IRANYekanExtra text-white">ویژه</p>
                <div className=" w-4 h-4 bg-transparent right-0 -mb-[40.5px] shadow-4xl  absolute rounded-br-[12px]"></div>
                <div className=" w-4 h-4 bg-transparent left-0 -mb-[40.5px] shadow-4xl2  absolute rounded-bl-[12px]"></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 right-0 -skew-y-12 "></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 left-0 skew-y-12 "></div>
            </div>
            <div className="w-full">
                <div className="h-[70px] w-full mt-[20px] flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <p className="font-IRANYekanBold text-[23px]">1000</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <p className="font-IRANYekanBold text-[23px]">5</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <p className="font-IRANYekanBold text-[23px]">3</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <p className="font-IRANYekanBold text-[23px]">2</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <p className="font-IRANYekanBold text-[22px]">هر 12 ساعت</p>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        {/* <TickWhite/> */}
                        <CloseWhite/>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        <TickWhite/>
                        {/* <CloseWhite/> */}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        <TickWhite/>
                        {/* <CloseWhite/> */}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        <TickWhite/>
                        {/* <CloseWhite/> */}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        {/* <TickWhite/> */}
                        <CloseWhite/>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        {/* <TickWhite/> */}
                        <CloseWhite/>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        {/* <TickWhite/> */}
                        <CloseWhite/>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        {/* <TickWhite/> */}
                        <CloseWhite/>
                    </div>
                </div>
                <div className="h-[70px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        {/* <TickWhite/> */}
                        <CloseWhite/>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        <TickWhite/>
                        {/* <CloseWhite/> */}
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        <TickWhite/>
                        {/* <CloseWhite/> */}
                    </div>
                </div>
                <div className="h-[53px] w-full mb-5 flex justify-center items-center ">
                <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                        {/* <TickWhite/> */}
                        <CloseWhite/>
                    </div>
                </div>
            </div>
        </div>
                    </div>
                    </div>
                    <div className="mr-[70px] b1115:mr-0 mt-[95px] b1115:mt-[40px]">
                        <div className="flex items-center mb-[32px]">
                            <p className="font-IRANYekanExtra text-[17px] w-[226px] ml-2">هزینه خرید اشتراک یک ماهه </p>
                            <div><InputWithIcon placeholder={"اینجا بنویسید"} /></div>
                        </div>
                        
                        <div className="flex items-center mb-[32px]">
                            <p className="font-IRANYekanExtra text-[17px] w-[226px] ml-2">درصد تخفیف اشتراک سالانه</p>
                            <div><InputWithIcon placeholder={"اینجا بنویسید"} /></div>
                        </div>

                        <div className=" mb-[32px]">
                            <p className="font-IRANYekanExtra text-[17px] w-[226px] ml-2 mb-4">لینک پرداخت</p>
                            <textarea
      className="font-IRANYekanNormal h-full min-h-[100px] w-full resize-none rounded-[5px] border border-inputBorder  px-[10px] py-[8px] font-sans text-sm font-normal text-blue-gray-700 outline outline-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200  disabled:resize-none disabled:border-0 disabled:bg-blue-gray-50"
      placeholder=" اینجا بنویسید"></textarea>
                        </div>
                    </div>
                    
                </div>

            </div>
            {showEnterModal ? <MainModal title={'تعداد موضوعات'} buttonName={'ذخیره'} setShowModal={setShowEnterModal} modalFunction={enterModalFunction} ><EditSubscriptionEnterModal/></MainModal> : null}
        </div>
    )
}

export default SpecialSubscriptionRequestInfo;