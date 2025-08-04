import {MainBottom1, MainBottom2} from "../../../components";
import StarBig from "../../../assets/icon/User/StarBig";
import StarMedium from "../../../assets/icon/User/StarMedium";
import StarSmall from "../../../assets/icon/User/StarSmall";
import Thing1 from "../../../assets/icon/User/Thing1";
import Thing2 from "../../../assets/icon/User/Thing2";
import Thing3 from "../../../assets/icon/User/Thing3";
import Thing4 from "../../../assets/icon/User/Thing4";
import Thing5 from "../../../assets/icon/User/Thing5";
import Thing6 from "../../../assets/icon/User/Thing6";
import Thing7 from "../../../assets/icon/User/Thing7";
import Thing8 from "../../../assets/icon/User/Thing8";
import Thing9 from "../../../assets/icon/User/Thing9";

const MainBottom = () => {
    return(
        <div className="pb-[17px] pt-[70px] relative bg-ThingPic1-bg bg-no-repeat bg-[right_top_4rem] ">
            
            <div className="flex justify-center px-[228px] 2xl:px-[110px] 2xl:minxl:px-[40px] "><MainBottom1/></div>
            <div className="flex justify-center px-[364px] h800:px-[30px] h800:xs:px-[10px] z-50"><MainBottom2/></div>

            
            <div className="absolute b1115:hidden  top-[3%] left-[38%] e1440:left-[33%]"><StarSmall/></div>
            <div className="absolute b1115:hidden top-[48%] left-[31%] e1440:left-[30%]"><StarSmall/></div>
            <div className="absolute b1115:hidden top-[45%] right-[41%] e1440:right-[34%]"><StarMedium/></div>
            <div className="absolute b1115:hidden top-[3.5%] right-[42%] e1440:right-[36%]"><StarBig/></div>
            <div className="absolute b1115:hidden top-[3%] left-[39%] e1440:left-[35%]"><Thing1/></div>
            {/* <div className="absolute top-[5%] right-[0%]"><Thing2/></div> */}
            <div className="absolute b1115:hidden top-[59%] right-[30%] a1475:right-[23%]"><Thing3/></div>
            <div className="absolute b1115:hidden top-[60%] left-[23%] e1440:left-[21%]"><Thing4/></div>
            <div className="absolute xl:hidden top-[78%] right-[27%] a1475:right-[23%]"><Thing5/></div>
            <div className="absolute xl:hidden top-[78%] left-[28%] d1690:left-[22%]"><Thing6/></div>
            <div className="absolute b1115:hidden top-[48%] left-[0%]"><Thing7/></div>
            <div className="absolute b1115:hidden top-[60%] right-[0%]"><Thing8/></div>
            {/* <div className="absolute top-[68%] left-[33%] z-10"><Thing9/></div> */}


            

        
        </div>
        
    )
}

export default MainBottom;