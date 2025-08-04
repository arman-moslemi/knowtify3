import { FaUsers } from "react-icons/fa";
import { useState } from 'react';
import { Link } from "react-router-dom";
import {ButtonMain, TableMain, RegisterRowTitles, InputWithIcon, MainModal, EditSubscriptionEnterModal} from "../../../components";
const EditSubscription = (props) => {

    const [showEnterModal, setShowEnterModal] = useState(false);
    
    const enterModalFunction = () => {
        setShowEnterModal(false);
    }

    
    return(
        <div className="px-5 c550:px-0">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">ویرایش اشتراک</p>
                    </div>
                    <Link to="/mainAdmin/subscriptions">
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain  ><p className="text-[15px] font-IRANYekanExtra">ذخیره</p></ButtonMain>
                    </div>
                    </Link>
                    

                </div>
                <div className="pt-[40px] px-[45px] sm:px-[5px] pb-[60px] flex b1115:flex-col">
                    <div className="flex ">
                    <div className="mt-[105px] w-[330px] ml-[35px] c550:ml-2"><RegisterRowTitles/></div>
                    <div>
                    <div className="w-[190px] c550:w-[150px] h-[1060px] rounded-[10px] bg-white shadow-row flex flex-col items-center">
            <div className={` w-[154px] relative h-[89px] rounded-[10px] flex justify-center items-center -mt-[18px] ${props?.title === 'برنزی' ? "bg-gradient-to-l from-bronze to-bronzs" : 
                props?.title === 'نقره ای' ? "bg-gradient-to-l from-silvere to-silvers" : 
                props?.title === 'طلایی' ? "bg-gradient-to-l from-golde to-golds" : 
                props?.title === 'الماسی' ? "bg-gradient-to-l from-diamonde to-diamonds" : 
                "bg-gradient-to-l from-speciale to-specials"}`}>
                <p className="text-[30px] font-IRANYekanExtra text-white">{props?.title}</p>
                <div className=" w-4 h-4 bg-transparent right-0 -mb-[40.5px] shadow-4xl  absolute rounded-br-[12px]"></div>
                <div className=" w-4 h-4 bg-transparent left-0 -mb-[40.5px] shadow-4xl2  absolute rounded-bl-[12px]"></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 right-0 -skew-y-12 "></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 left-0 skew-y-12 "></div>
            </div>
            <div className="w-full">
                <div className="h-[70px] w-full mt-[20px] flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                {props?.title === "ویژه" ?
                <div className="w-[110px] h-[27px]"><ButtonMain btFunction={()=>setShowEnterModal(true)} color={"yellow-none"}><p className="text-[12px] font-IRANYekanBold">وارد کردن مقادیر</p></ButtonMain></div>
                :
                <InputWithIcon placeholder={"تایپ کنید"} width="110px" h="27"/>
                }
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                {props?.title === "ویژه" ?
                <div className="w-[110px] h-[27px]"><ButtonMain btFunction={()=>setShowEnterModal(true)} color={"yellow-none"}><p className="text-[12px] font-IRANYekanBold">وارد کردن مقادیر</p></ButtonMain></div>
                :
                <InputWithIcon placeholder={"تایپ کنید"} width="110px" h="27"/>
                }
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                {props?.title === "ویژه" ?
                <div className="w-[110px] h-[27px]"><ButtonMain btFunction={()=>setShowEnterModal(true)} color={"yellow-none"}><p className="text-[12px] font-IRANYekanBold">وارد کردن مقادیر</p></ButtonMain></div>
                :
                <InputWithIcon placeholder={"تایپ کنید"} width="110px" h="27"/>
                }
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                {props?.title === "ویژه" ?
                <div className="w-[110px] h-[27px]"><ButtonMain btFunction={()=>setShowEnterModal(true)} color={"yellow-none"}><p className="text-[12px] font-IRANYekanBold">وارد کردن مقادیر</p></ButtonMain></div>
                :
                <InputWithIcon placeholder={"تایپ کنید"} width="110px" h="27"/>
                }
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                {props?.title === "ویژه" ?
                <div className="w-[110px] h-[27px]"><ButtonMain btFunction={()=>setShowEnterModal(true)} color={"yellow-none"}><p className="text-[12px] font-IRANYekanBold">وارد کردن مقادیر</p></ButtonMain></div>
                :
                <InputWithIcon placeholder={"تایپ کنید"} width="110px" h="27"/>
                }
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsMa" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsMa" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsM" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsM" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isj" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isj" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isi" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isi" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ish" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ish" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isg" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isg" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isf" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isf" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ise" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ise" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[70px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isd" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isd" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isc" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isc" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isb" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isb" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full mb-5 flex justify-center items-center ">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isa" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px] " type="radio" name="Isa" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
            </div>
        </div>
                    </div>
                    </div>
                    <div className="mr-[70px] b1115:mr-0 b1115:mt-[40px] mt-[95px]">
                        <div className="flex items-center mb-[32px]">
                            <p className="font-IRANYekanExtra text-[17px] w-[226px] ml-2">هزینه خرید اشتراک یک ماهه </p>
                            <div><InputWithIcon placeholder={"اینجا بنویسید"} /></div>
                        </div>
                        <div className="flex items-center mb-[32px]">
                            <p className="font-IRANYekanExtra text-[17px] w-[226px] ml-2">هزینه خرید اشتراک سه ماهه </p>
                            <div><InputWithIcon placeholder={"اینجا بنویسید"} /></div>
                        </div>
                        <div className="flex items-center mb-[32px]">
                            <p className="font-IRANYekanExtra text-[17px] w-[226px] ml-2">هزینه خرید اشتراک شش ماهه </p>
                            <div><InputWithIcon placeholder={"اینجا بنویسید"} /></div>
                        </div>
                        <div className="flex items-center mb-[32px]">
                            <p className="font-IRANYekanExtra text-[17px] w-[226px] ml-2">هزینه خرید اشتراک سالانه</p>
                            <div><InputWithIcon placeholder={"اینجا بنویسید"} /></div>
                        </div>
                        <div className="flex items-center mb-[32px]">
                            <p className="font-IRANYekanExtra text-[17px] w-[226px] ml-2">درصد تخفیف اشتراک سالانه</p>
                            <div><InputWithIcon placeholder={"اینجا بنویسید"} /></div>
                        </div>
                    </div>
                    
                </div>

            </div>
            {showEnterModal ? <MainModal title={'تعداد موضوعات'} buttonName={'ذخیره'} setShowModal={setShowEnterModal} modalFunction={enterModalFunction} ><EditSubscriptionEnterModal/></MainModal> : null}
        </div>
    )
}

export default EditSubscription;