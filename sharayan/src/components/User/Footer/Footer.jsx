import Logo from "../../../assets/icon/User/Logo"
import Headphones from "../../../assets/icon/User/Headphones";
import Email from "../../../assets/icon/User/Email";
import Loc from "../../../assets/icon/User/Loc";
import Insta from "../../../assets/icon/User/Insta";
import Tele from "../../../assets/icon/User/Tele";
import Linkedin from "../../../assets/icon/User/Linkedin";

const Footer = () => {
    return(
        <div className="w-full  bg-secondColor bg-hero-pattern bg-no-repeat bg-center flex flex-wrap justify-between pt-[57px] pb-[55px] pl-[60px] pr-[65px] c550:pl-[25px] c550:pr-[25px]">
            <div className="pt-2 mt-8 ml-8">
                <p className="text-[20px] font-IRANYekanExtra text-mainWhite mb-4">راه های ارتباطی با ما</p>
                <div className="flex mb-3">
                    <Headphones/>
                    <p className="text-[15px] text-mainWhite font-IRANYekanMedium mr-[10px]">02188596241 - 02188957469 </p>
                </div>
                <div className="flex mb-3">
                    <Email/>
                    <p className="text-[15px] text-mainWhite font-IRANYekanMedium mr-[10px]">info@afkar.com</p>
                </div>
                <div className="flex mb-3">
                    <Loc/>
                    <p className="text-[15px] text-mainWhite font-IRANYekanMedium mr-[15px]">تهران، اشرفی اصفهانی ، خیابان امام حسین</p>
                </div>
            </div>
            <div className="flex flex-col pt-2 mt-8 ml-8">
                
                    <p className="text-[20px] text-mainWhite font-IRANYekanExtra mb-[18px]">لینک های کاربردی</p>
                    <div className="flex flex-col">
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="">لینک اول</a>
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="">لینک دوم</a>
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="">لینک سوم</a>
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="">لینک چهارم</a>
                        
                    </div>
            </div>
            <div className="flex flex-col pt-2 mt-8 ml-8">
                
                    <p className="text-[20px] text-mainWhite font-IRANYekanExtra mb-[18px]">لینک های کاربردی</p>
                    <div className="flex flex-col">
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="">لینک اول</a>
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="">لینک دوم</a>
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="">لینک سوم</a>
                        <a className="text-[15px] text-mainWhite font-IRANYekanMedium mb-[6px]" href="">لینک چهارم</a>
                        
                    </div>
            </div>
            <div className="mt-8">
                <div className="flex items-center mb-3">
                    <Logo color={'#E0E0E0'} width={'83px'} height={'52px'}/>
                    <p className="text-[20px] text-mainWhite font-IRANYekanExtra mr-[14px]">لوگو</p>
                </div>
                <p className="text-[18px] xs:text-[15px] text-mainWhite font-IRANYekanMedium w-[380px] c550:w-auto text-justify mb-5">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه </p>
                <div className="flex">
                    <div className="ml-[10px]"><Insta/></div>
                    <div className="ml-[10px]"><Tele/></div>
                    <div><Linkedin/></div>
                </div>
            </div>
        </div>   
    )
}

export default Footer;