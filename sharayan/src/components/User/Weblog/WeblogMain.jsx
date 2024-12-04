import RightSmallGray from "../../../assets/icon/User/RightSmallGray";
import LeftSmallGray from "../../../assets/icon/User/LeftSmallGray";
import {WeblogBigBox, WeblogSmallBox} from "../../../components";

const WeblogMain = (props) =>{
    return(
        <div  className="pt-[74px] pb-[205px] px-[50px]">
            <div className="pt-[18px] pb-[54px] rounded-[5px] shadow-bigbox">
                <div className="pr-[15px] flex justify-start items-center">
                    <div className="w-[23px] h-[10px] rounded-[50px] shadow-smallyellow bg-mainColor "></div>
                    <div className="w-[10px] h-[10px] rounded-full shadow-smallyellow bg-mainColor mr-[5px] ml-[10px]"></div>
                    <p className="font-IRANYekanExtra text-[30px] text-textColor">وبلاگ</p>
                </div>
                <div className="w-full pt-[22px] px-[40px] flex flex-wrap">
                    <div className="w-[72%] ml-[2%] mb-10"><WeblogBigBox/></div>
                    <div className="w-[26%] mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] ml-[2%] mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] ml-[2%] mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] ml-[2%] mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] ml-[2%] mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] mb-10"><WeblogSmallBox/></div>
                    <div className="w-[26%] ml-[2%]"><WeblogSmallBox/></div>
                    <div className="w-[72%]"><WeblogBigBox/></div>
                </div>
                <div className="w-full flex justify-center mt-[59px]">
                    <button className="w-[25px] h-[25px] border-[1px] border-secondColor rounded-full ml-[7px] flex justify-center items-center"><RightSmallGray/></button>
                    <button className="w-[25px] h-[25px] border-[1px] border-secondColor rounded-full ml-[7px] flex justify-center items-center"><p className="text-[14px] text-gray2 font-IRANYekanBold">3</p></button>
                    <button className="w-[25px] h-[25px] border-[1px] bg-secondColor border-secondColor rounded-full ml-[7px] flex justify-center items-center"><p className="text-[14px] text-white font-IRANYekanBold">2</p></button>
                    <button className="w-[25px] h-[25px] border-[1px] border-secondColor rounded-full ml-[7px] flex justify-center items-center"><p className="text-[14px] text-gray2 font-IRANYekanBold">1</p></button>
                    <button className="w-[25px] h-[25px] border-[1px] border-secondColor rounded-full flex justify-center items-center"><LeftSmallGray/></button>
                </div>
            </div>
        </div>
           
    )
}

export default WeblogMain;