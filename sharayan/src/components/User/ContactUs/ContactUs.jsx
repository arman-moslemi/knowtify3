import StarBig from "../../../assets/icon/User/StarBig";
import StarSmall from "../../../assets/icon/User/StarSmall";
import Thing1 from "../../../assets/icon/User/Thing1";
import {ContactUsBox} from "../../../components";
import { FaMobileAlt } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";
import { IoIosMailOpen } from "react-icons/io";
import { PiMapPinLineFill } from "react-icons/pi";



const ContactUs = () =>{
    return(
        <div className="pt-[138px] bg-ThingPic5-bg bg-no-repeat relative bg-[right_bottom_7rem]">
            <div className="w-full h-[140px] flex justify-center">
                <div className="h-full flex u390:hidden justify-center items-start"><StarBig/></div>
                <div className="h-full flex justify-center items-end pr-[15px] pb-[30px]">
                    <p className="font-IRANYekanExtra text-[40px] text-textYellow">تماس با ما</p>
                </div>
                <div className="h-full flex flex-col justify-end items-start pr-[22px] ">
                    <div className="mb-2 u390:hidden"><StarSmall/></div>
                    <div className="u390:hidden"><Thing1/></div>
                </div>
            </div>
            <div className="flex flex-wrap pt-[21px] pb-[255px] sm:pb-[100px] px-[75px] sm:px-[20px] justify-center">
                <div className="w-[23.5%] xl:w-[49%] xl:sm:w-[100%] ml-[1.5%] xl:ml-[2%] xl:sm:ml-0"><ContactUsBox title={"شماره تماس"} text1={"021-569874256"} text2={"021-869547123"} icon={<BiSolidPhoneCall color="#2E3F59" size={55} />}/></div>
                <div className="w-[23.5%] xl:w-[49%] xl:sm:w-[100%] ml-[1.5%] xl:ml-0"><ContactUsBox title={"پست الکترونیک"} text1={"info@bordanews.com"} text2={"info@bordanews.com"} icon={<IoIosMailOpen color="#2E3F59" size={55} />}/></div>
                <div className="w-[23.5%] xl:w-[49%] xl:sm:w-[100%] ml-[1.5%] xl:ml-[2%] xl:sm:ml-0"><ContactUsBox title={"آدرس"} text1={"تهران،خیابان آزادی ، مرکز خبرگزاری بردار"} text2={""} icon={<PiMapPinLineFill color="#2E3F59" size={55} />}/></div>
                <div className="w-[23.5%] xl:w-[49%] xl:sm:w-[100%]"><ContactUsBox title={"تلفن همراه"} text1={"0912-5269874"} text2={"0935-1945269"} icon={<FaMobileAlt color="#2E3F59" size={55} />}/></div>
            </div> 
        </div>
    )
}

export default ContactUs;