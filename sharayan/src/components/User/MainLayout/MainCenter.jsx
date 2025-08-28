import { GroupNews } from "../../../components";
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
            title: "رصد لحظه‌ای پیام‌ها",
            text: "گفت‌وگوهای مرتبط با برندتان را از شبکه‌های اجتماعی، به‌صورت زنده دریافت کنید.",
            icon: <Icon1 />
        },
        {
            title: "فیلترهای هوشمند",
            text: "داده‌ها را براساس پلتفرم، زمان یا موضوع دلخواه خود، سریع‌تر و هدفمندتر ببینید.",
            icon: <Icon2 />
        },

    ];
    const Collection2 = [
        {
            title: "تحلیل احساسات کاربران",
            text: "از احساسات مثبت، منفی یا خنثی کاربران درباره موضوعات مختلف باخبر شوید.",
            icon: <Icon1 />
        },
        {
            title: "مشاهده ابرکلمات و هشتگ‌های پرتکرار",
            text: "پرتکرارترین کلمات و هشتگ‌ها را شناسایی کنید تا از مهم‌ترین دغدغه های کاربران مطلع شوید.",
            icon: <Icon2 />
        },
        {
            title: "گزارش‌های آماری عددی و تصویری",
            text: "با استفاده از نمودارها و جداول قابل‌فهم، داده‌ها را دقیق‌تر بررسی کنید و تصویر واضح‌تری از وضعیت برندتان به‌دست آورید.",
            icon: <Icon2 />
        },
    ];
    const Collection3 = [
        {
            title: "چت‌ بات تحلیلی",
            text: "بدون نیاز به دانش تخصصی، با چت‌بات گفتگو کنید و بر اساس داده‌های واقعی، بینش‌هایی کاربردی برای برای انتخاب بهترین اقدام در برابر شرایط بازار دریافت کنید.",
            icon: <Icon3 />
        },
        {
            title: "مقایسه با رقبا",
            text: "جایگاه برندتان را در مقایسه با رقبا ببینید و نقاط قوت و ضعف خود را دقیق‌تر ارزیابی کنید.",
            icon: <Icon4 />
        },
        {
            title: "نظرسنجی هوشمند",
            text: "دیدگاه مستقیم مخاطبان را با طراحی سریع و هدفمند نظرسنجی جمع‌آوری کنید و بازخوردهای کاربردی بگیرید.",
            icon: <Icon4 />
        },
    ];

    return (
        <div className="px-[50px] md:px-[20px]">
            <div className="bg-bgGray rounded-[50px] mb-[57px]"><GroupNews
                link={'/service'}
                title={"همیشه در جریان بمانید"}
                text={"بازار همیشه در حال صحبت است. با رصد لحظه‌ای شبکه‌های اجتماعی، نگذارید هیچ سیگنالی از نگاه‌تان دور بماند."}
                pic={<Pic1 width={isSmallScreen ? '300' : '582'} height={isSmallScreen ? '300' : '565'} />}
                collection={Collection1}
            /></div>
            <div className="mb-[38px]"><GroupNews
                link={'/service'}
                title={"درک عمیق تری از مخاطبان خود داشته باشید "}
                text={"داده ها زمانی ارزشمندند که تحلیل شوند. پلتفرم ما به شما کمک می‌کند لایه‌های پنهان گفت‌وگوهای اجتماعی را بشکافید، احساسات مخاطبان را بفهمید و به تصویری واضح‌تر از ذهنیت بازار برسید."}
                pic={<Pic2 width={isSmallScreen ? '300' : '594'} height={isSmallScreen ? '300' : '563'} />}
                collection={Collection2}
                left={true}
            /></div>
            <div className="bg-bgGray rounded-[50px]"><GroupNews
                link={'/service'}
                title={"داده ها را به تصمیم های هوشمندانه تبدیل کنید "}
                text={"تحلیل داده‌ها کافی نیست بلکه باید بتوانید بر اساس آن‌ها تصمیم بگیرید. پلتفرم ما به شما کمک می‌کند از داده‌های بدست آمده، اقدامات مناسب برای بهبود عملکرد برندتان را پیدا کنید."}
                pic={<Pic3 width={isSmallerScreen ? '300' : isSmallScreen ? '400' : '674'} height={isSmallScreen ? '300' : '450'} />}
                collection={Collection3}
            /></div>
        </div>
    )
}

export default MainCenter;