import MainTopPic from "../../../assets/icon/User/MainTopPic";
import {SmallNews} from "../../../components";
import Hashtag from "../../../assets/icon/User/Hashtag";
import Diagram from "../../../assets/icon/User/Diagram";
import Icon1 from "../../../assets/icon/User/MainTopIcon1";
import Icon2 from "../../../assets/icon/User/MainTopIcon2";

const MainTop = () => {
    return(
        <div className="pt-[57px] px-[78px] pb-[100px] flex items-center justify-center">
            <div>
                <div className="mb-[33px]"><SmallNews icon={<Hashtag/>} text={"در جریان هشتگ‌ها قرار بگیرید تا موفق شوید!"} title={"هشتگ‌های ترند شده"}/></div>
                <div><SmallNews icon={<Diagram/>} text={"در جریان هشتگ‌ها قرار بگیرید تا موفق شوید!"} title={"آگاهی از آمار نظرات کاربران"}/></div>
            </div>
            <div className="flex flex-col items-center mx-[60px]">
                <p className="text-[30px] text-textColor font-IRANYekanExtra mb-[24px]">رصد و تحلیل شبکه های اجتماعی</p>
                <MainTopPic/>
            </div>
            <div>
                <div className="mb-[33px]"><SmallNews icon={<Hashtag/>} text={"در جریان هشتگ‌ها قرار بگیرید تا موفق شوید!"} title={"هشتگ‌های ترند شده"}/></div>
                <div><SmallNews icon={<Diagram/>} text={"در جریان هشتگ‌ها قرار بگیرید تا موفق شوید!"} title={"آگاهی از آمار نظرات کاربران"}/></div>
            </div>
            <div className="absolute top-[28%] left-[32%]"><Icon1/></div>
            <div className="absolute top-[61%] right-[31%]"><Icon2/></div>

        </div>
    )
}

export default MainTop;