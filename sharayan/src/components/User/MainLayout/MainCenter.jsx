import {GroupNews} from "../../../components";
import { useMediaQuery } from 'react-responsive';
import Pic1 from "../../../assets/icon/User/MainCenterPic1";
import Pic2 from "../../../assets/icon/User/MainCenterPic2";
import Pic3 from "../../../assets/icon/User/MainCenterPic3";
import Icon1 from "../../../assets/icon/User/MainCenterIcon1";
import Icon2 from "../../../assets/icon/User/MainCenterIcon2";
import Icon3 from "../../../assets/icon/User/MainCenterIcon3";
import Icon4 from "../../../assets/icon/User/MainCenterIcon4";

const MainCenter = () => {

    const isSmallScreen = useMediaQuery({ query: '(max-width: 800px)' });
    const isSmallerScreen = useMediaQuery({ query: '(max-width: 400px)' });


    const Collection1 = [
        {
            title: "آگاهی از میزان استفاده کلمه کلیدی",
            text: "تعداد دفعات تکرار یک کلمه کلیدی را ارزیابی کنید.",
            icon: <Icon1/>
        },
        {
            title: "پیشنهاد کلمه کلیدی مرتبط با کلمه‌ی اصلی",
            text: "پیشنهاد کلمه کلیدی مشابه برای موضوع مورد نظر",
            icon: <Icon2/>
        },
        {
            title: "برندها را رصد کنید",
            text: "جمع‌آوری اطلاعات از تعداد کثیری از منابع آنلاین",
            icon: <Icon2/>
        },
    ];
    const Collection2 = [
        {
            title: "مشاهده نتایج به صورت نموداری",
            text: "آمار موافقین و مخالفین را به صورت نموداری مشاهده کنید",
            icon: <Icon1/>
        },
        {
            title: "تجزیه و تحلیل آمار و نمودارها",
            text: "آنالیز نمودارها و دیتاهای جمع آوری شده",
            icon: <Icon2/>
        }
    ];
    const Collection3 = [
        {
            title: "تعداد هشتگ‌ها را بررسی کنید",
            text: "تعداد منشن‌ها با هشتگ مورد نظر را نیز رصد کنید",
            icon: <Icon3/>
        },
        {
            title: "میزان تعاملات با هشتگ را در نظر بگیرید",
            text: "به معیارهای مهم برای استفاده از هشتگ مورد نظر توجه کنید",
            icon: <Icon4/>
        }
    ];

    return(
        <div className="px-[50px] md:px-[20px]">
            <div className="bg-bgGray rounded-[50px] mb-[57px]"><GroupNews
            link={'/service'} 
            title={"رصد پیام‌های مرتبط با برند"}
            text={"با توجه به تحلیل‌های صورت گرفته، کلید واژه مناسب برای محتوای مورد نظر شما را ارائه می‌دهد تا به کمک ابزارهای مختلف این کلید واژه را گسترش دهید و در تولید محتوا روی این کلمه ی خاص مانور دهید."}
            pic={<Pic1 width={isSmallScreen ? '300' : '582'} height={isSmallScreen ? '300' : '565'} />}
            collection={Collection1}
            /></div>
            <div className="mb-[38px]"><GroupNews
            link={'/service'} 
            title={"تحلیل‌ها و آمارها"}
            text={"کامنت‌ها ، محتواها و منشن‌ها را رصد کنید تا در جریان آمار موافقین و مخالفین خود قرار بگیرید.با آنالیز این آمار مثبت یا منفی بدانید که در چه مسیری را نیاز است طی کنید."}
            pic={<Pic2 width={isSmallScreen ? '300' : '594'} height={isSmallScreen ? '300' : '563'} />}
            collection={Collection2}
            left={true}
            /></div>
            <div className="bg-bgGray rounded-[50px]"><GroupNews
            link={'/service'} 
            title={"آگاهی از موضوعات جدید و پربازدید"}
            text={"هشتگ‌های مختلف را ردیابی کنید و اینفلوئنسرها را شناسایی کنید.اثرات یک هشتگ را بررسی کنید.تعاملات مرتبط با آن هشتگ را رصد کنید و میزان تعامل کاربر با آن را ارزیابی کنید."}
            pic={<Pic3 width={isSmallerScreen ? '300' : isSmallScreen ? '400' : '674'} height={isSmallScreen ? '300' : '450'} />}
            collection={Collection3}
            /></div>
        </div>
    )
}

export default MainCenter;