import { ButtonMain, WhyNews } from "../../../components";
import Right from "../../../assets/icon/User/Right";
import Left from "../../../assets/icon/User/Left";
import Icon1 from "../../../assets/icon/User/MainBottomPic1";
import Icon2 from "../../../assets/icon/User/MainBottomPic2";
import Icon3 from "../../../assets/icon/User/MainBottomPic3";
import Icon4 from "../../../assets/icon/User/MainBottomPic4";

const MainBottom1 = () => {
    return (
        <div className="w-full">
            <div className="flex items-end c550:flex-col w-full mb-[10px]">
                <div className="w-full flex justify-center c550:justify-start pr-[92px] c550:pr-0 pb-[25px]">
                    <p className="font-IRANYekanExtra text-[32px] xs:text-[28px] ">چرا نوتیفای؟</p>
                </div>
                <div className="flex">
                    <div className="w-[43px] h-[43px] ml-[6px]"><ButtonMain><div className="flex justify-center"><Right /></div></ButtonMain></div>
                    <div className="w-[43px] h-[43px]"><ButtonMain color={"white"}><div className="flex justify-center"><Left /></div></ButtonMain></div>
                </div>
            </div>
            <div className="flex flex-wrap">
                <div className="w-[23.5%] b1115:w-[49%] b1115:sm:w-[100%] z-40 ml-[2%] sm:ml-0"><WhyNews icon={<Icon1 />} title={"چت‌ بات تحلیلی تعاملی"} text={"چت‌بات تحلیلی به سؤالات شما پاسخ می‌دهد و با تفسیر داده‌های بازار، در تصمیم‌گیری‌های استراتژیک همراه‌تان است."} /></div>
                <div className="w-[23.5%] b1115:w-[49%] b1115:sm:w-[100%] z-40 ml-[2%] b1115:ml-0 sm:mt-4"><WhyNews icon={<Icon2 />} title={"طراحی کاربرپسند و به‌روز"} text={"رابط کاربری ساده، مدرن و روان طراحی شده تا مدیران بتوانند به‌راحتی و بدون پیچیدگی به اطلاعات مهم دسترسی پیدا کنند."} /></div>
                <div className="w-[23.5%] b1115:w-[49%] b1115:sm:w-[100%] z-40 ml-[2%] b1115:mt-4 sm:ml-0"><WhyNews icon={<Icon3 />} title={"داده‌های لحظه‌ای و به‌روز"} text={"داده‌ها به‌صورت مداوم از شبکه‌های اجتماعی استخراج و تحلیل می‌شوند تا شما همیشه در جریان آخرین تغییرات بازار باشید."} /></div>
                <div className="w-[23.5%] b1115:w-[49%] b1115:sm:w-[100%] z-40 b1115:mt-4"><WhyNews icon={<Icon4 />} title={"پوشش متنوع و دقیق داده‌ها"} text={"با رصد نظرات کاربران از منابع مختلف، تصویر کامل‌تر و واقعی‌تری از ذهنیت عمومی دریافت ‌کنید."} /></div>

            </div>
        </div>
    )
}

export default MainBottom1;