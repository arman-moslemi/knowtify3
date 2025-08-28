import LogoBig from "../../../assets/img/knowtifyLogo.png";
import Thing11 from "../../../assets/icon/User/Thing11";

const AboutUs = () =>{
    return(
        <div className="px-[130px] md:px-[30px] pt-[108px] md:pt-[50px] pb-[103px] md:pb-[50px]">
            <div className="px-[48px] md:px-[28px] pt-[55px] pb-[165px] md:pb-[50px] shadow-yellowShadow rounded-[50px] flex flex-col items-center">

                <img src={LogoBig} className="w-[310px] md:w-[50%]"/>
                <div className="flex h-[90px] items-center pr-28 xl:pr-14 xl:xs:pr-7">
                    <p className="font-IRANYekanExtra text-[40px] md:text-[28px] md:xs:text-[22px] text-textYellow ml-5">آشنایی با نوتیفای</p>
                    <div className="h-full flex xl:hidden items-start"><Thing11/></div>
                </div>
                <p className="font-IRANYekanBold text-center leading-9 mt-[34px] text-[15px] xs:text-[13px]">
                در دنیایی که داده‌ها به‌سرعت تولید می‌شوند و صداهای کاربران در شبکه‌های اجتماعی از هر زمان دیگری بلندتر شده‌اند، ما بر این باوریم که شنیدن و درک این صداها، کلید تصمیم‌گیری‌های هوشمندانه است. پلتفرم ما با ترکیب فناوری‌های پیشرفته تحلیل داده و هوش مصنوعی، به کسب‌وکارها و سازمان‌ها کمک می‌کند تا بدون نیاز به تیم تخصصی، نبض بازار را در دست بگیرند و از میان انبوه پیام‌ها، بینش‌های قابل‌اقدام استخراج کنند.ما با تمرکز بر سادگی، دقت و سرعت، ابزاری را طراحی کرده‌ایم که فراتر از یک داشبورد تحلیلی است. با قابلیت‌هایی مانند رصد لحظه‌ای، تحلیل احساسات، مقایسه رقبا و چت‌بات تحلیلی، تلاش می‌کنیم به شما کمک کنیم تصویر شفاف‌تری از ذهنیت مخاطبان داشته باشید و در مسیر رشد و تصمیم‌گیری، هوشمندانه‌تر حرکت کنید.
                </p>                 

            </div>

        </div>
    )
}

export default AboutUs;