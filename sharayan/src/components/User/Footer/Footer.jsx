import Logo from "../../../assets/img/knowtifyWhite.png"
import Headphones from "../../../assets/icon/User/Headphones";
import Email from "../../../assets/icon/User/Email";
import Loc from "../../../assets/icon/User/Loc";
import Insta from "../../../assets/icon/User/Insta";
import Tele from "../../../assets/icon/User/Tele";
import Linkedin from "../../../assets/icon/User/Linkedin";

const Footer = () => {
    return(
        <div className="w-full  bg-secondColor z-1000 bg-hero-pattern bg-no-repeat bg-center flex flex-wrap justify-between pt-[57px] pb-[55px] pl-[60px] pr-[65px] c550:pl-[25px] c550:pr-[25px]">
            <div className="pt-2 mt-8 ml-8">
                <p className="text-[20px] font-IRANYekanExtra text-mainWhite mb-4">راه های ارتباطی با ما</p>
                <div className="flex mb-3">
                    <Headphones/>
                    <p className="text-[15px] text-mainWhite font-IRANYekanMedium mr-[10px]">09338829572 - 02144492275 </p>
                </div>
                <div className="flex mb-3">
                    <Email/>
                    <p className="text-[15px] text-mainWhite font-IRANYekanMedium mr-[10px]">info@cokatex.com</p>
                </div>
                <div className="flex mb-3">
                    <Loc/>
                    <p className="text-[15px] text-mainWhite font-IRANYekanMedium mr-[15px]">تهران، اشرفی اصفهانی ، خیابان امام حسین</p>
                </div>
            </div>
       
            <div className="flex flex-col pt-2 mt-8 ml-8">
                
                    <p className="text-[20px] text-mainWhite font-IRANYekanExtra mb-[18px]">لینک های کاربردی</p>
                    <div className="flex flex-col items-center">
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="/contactUs">درباره ما</a>
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="/aboutUs">تماس با ما</a>
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="/registration">تعرفه ها</a>
                        
                        
                    </div>
            </div>
            <div className="mt-8">
                <div className="flex items-center mb-3">
                    <img src={Logo} alt="" className="w-[120px]"/>
                    
                </div>
                <p className="text-[18px] xs:text-[15px] text-mainWhite font-IRANYekanMedium w-[380px] c550:w-auto text-justify mb-5">
                ما در نوتیفای تلاش می‌کنیم تا تصمیم‌گیری‌های برندها را بر پایه‌ی داده‌های واقعی و تحلیل‌شده از شبکه‌های اجتماعی آسان‌تر و دقیق‌تر کنیم و با جمع‌آوری لحظه‌ای داده‌ها، تحلیل احساسات، و چت‌بات هوشمند تحلیلی، بینش‌های قابل‌فهم و قابل‌اقدام را در اختیار شما قرار می‌دهیم. اینجا، صداهای پنهان بازار شنیده می‌شوند.</p>
                {/* <div className="flex">
                    <div className="ml-[10px]"><Insta/></div>
                    <div className="ml-[10px]"><Tele/></div>
                    <div><Linkedin/></div>
                </div> */}
            </div>
        </div>   
    )
}

export default Footer;