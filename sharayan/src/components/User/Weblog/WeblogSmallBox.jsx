import picture from "../../../assets/img/UserImg/picture2.png"
import ArrowLeft from "../../../assets/icon/User/ArrowLeft"
import { Outlet, Link } from "react-router-dom";

const WeblogSmallBox = (props) =>{
    return(
        <div className="h-[352px] w-full rounded-[8px] border-[2px] border-borderGray3">
            <div className="h-[53%] w-full border-b-[2px] border-borderGray3">
                <img className="h-full w-full rounded-t-[8px]" src={picture} alt="picture" />
            </div>
            <div className="h-[46%] flex flex-col justify-between py-[20px] px-[15px]">
                <div>
                    <p className="font-IRANYekanMedium text-[14px] mb-5">تاریخ پیش فرض</p>
                    <p className="font-IRANYekanExtra text-[20px] mb-5">تایتل شماره پیش فرض</p>
                </div>
                <Link to={'/artikel'}><div className="flex justify-end items-center">
                    <p className="font-IRANYekanMedium text-[14px] ml-4">ادامه مطلب</p>
                    <ArrowLeft/>
                </div></Link>
            </div>
        </div>
           
    )
}

export default WeblogSmallBox;