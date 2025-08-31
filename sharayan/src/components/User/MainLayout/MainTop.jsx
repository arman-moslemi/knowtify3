import MainTopPic from "../../../assets/icon/User/MainTopPic";
import {SmallNews} from "../../../components";
import Hashtag from "../../../assets/icon/User/Hashtag";
import Diagram from "../../../assets/icon/User/Diagram";
import Icon1 from "../../../assets/icon/User/MainTopIcon1";
import Icon2 from "../../../assets/icon/User/MainTopIcon2";


const MainTop = () => {
    return(
        <div className="pt-[57px] px-[78px] pb-[100px] h800:pb-[60px] md:pt-[40px] md:px-[30px] ">
            <div className="hidden xl:flex flex-col items-center mx-[60px] mb-12 h800:mb-7 h800:mx-1">
                <p className="text-[30px] md:text-[22px] md:xs:text-[18px] text-textColor font-IRANYekanExtra mb-[24px]">رصد و تحلیل شبکه‌های اجتماعی</p>
                <div className=" xs:hidden "><MainTopPic size={'438'}/></div>
                <div className=" hidden xs:flex "><MainTopPic size={'300'}/></div>
            </div>
            <div className="grid grid-cols-3 h800:flex-col  items-center justify-center">
            <div className="col-span-1 xl:col-span-3 xl:ml-12 h800:ml-0 h800:mb-8 ">
                <div className="mb-[33px]"><SmallNews id="div1" name="name1" icon={<Hashtag id="div11" name="name11"/>} text={"گفت‌وگوهای عمومی درباره برندتان را در لحظه دنبال کنید و روندها را شناسایی کنید."} title={"رصد پیام‌های کاربران"}/></div>
                <div><SmallNews id="div2" name="name2" icon={<Diagram id="div22" name="name22"/>} text={"از احساسات کاربران نسبت به موضوعات مختلف باخبر شوید و نمودارهای قابل تفسیر دریافت کنید."} title={"تحلیل احساسات و گزارش آماری"}/></div>
            </div>
            <div className="col-span-1 flex xl:hidden flex-col items-center">
                <p className="text-[30px] text-nowrap text-textColor font-IRANYekanExtra mb-[24px]">رصد و تحلیل شبکه‌های اجتماعی</p>
                <MainTopPic/>
            </div>
            <div className="col-span-1 xl:col-span-3 xl:mt-[33px] md:mt-6 ">
                <div className="mb-[33px]"><SmallNews id="div3" name="name3"icon={<Hashtag id="div33" name="name33"/>} title={"چت بات هوشمند تحلیلی"} text={"سؤال بپرسید، تفسیر بخواهید، مقایسه کنید؛ چت‌بات ما داده‌های پیچیده را به بینش‌های کلیدی تبدیل می‌کند."}/></div>
                <div><SmallNews id="div4" name="name4" icon={<Diagram id="div44" name="name44"/>} text={"جایگاه خود را نسبت به رقبا ببینید و نقاط قوت و ضعفتان را شناسایی کنید."} title={"مقایسه با رقبا"}/></div>
            </div>
            </div>
            
            <div className="absolute top-[200px] left-[28%] 2xl:left-[24%] e1440:left-[22%] xl:hidden "><Icon1/></div>
            <div className="absolute top-[530px] right-[29%] 2xl:right-[25%] xl:hidden"><Icon2/></div>

        </div>
    )
}

export default MainTop;