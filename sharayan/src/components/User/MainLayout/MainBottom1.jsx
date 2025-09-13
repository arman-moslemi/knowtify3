import { ButtonMain, WhyNews } from "../../../components";
import Right from "../../../assets/icon/User/Right";
import Left from "../../../assets/icon/User/Left";
import Icon1 from "../../../assets/icon/User/MainBottomPic1";
import Icon2 from "../../../assets/icon/User/MainBottomPic2";
import Icon3 from "../../../assets/icon/User/MainBottomPic3";
import Icon4 from "../../../assets/icon/User/MainBottomPic4";
import { useTranslation } from "react-i18next";
const MainBottom1 = () => {
    const { t, i18n } = useTranslation("mainBottom1");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const box1  = t("why",{returnObjects:true});
    return (
        <div className="w-full">
            <div className="flex items-end c550:flex-col w-full mb-[10px]">
                <div className="w-full flex justify-center c550:justify-start pr-[92px] c550:pr-0 pb-[25px]">
                    <p className={`${isFA ? "font-IRANYekanExtra" : "font-EnglishTitle" } text-[32px] xs:text-[28px] `}>{t('why.title')}</p>
                </div>
                <div className="flex">
                    <div className="w-[43px] h-[43px] ml-[6px]"><ButtonMain><div className="flex justify-center"><Right /></div></ButtonMain></div>
                    <div className="w-[43px] h-[43px]"><ButtonMain color={"white"}><div className="flex justify-center"><Left /></div></ButtonMain></div>
                </div>
            </div>
            <div className="flex flex-wrap">
                <div className="w-[23.5%] b1115:w-[49%] b1115:sm:w-[100%] z-40 ml-[2%] sm:ml-0"><WhyNews icon={<Icon3  />} title={box1.items[0].title} text={box1.items[0].text} /></div>
                <div className="w-[23.5%] b1115:w-[49%] b1115:sm:w-[100%] z-40 ml-[2%] b1115:ml-0 sm:mt-4"><WhyNews icon={<Icon4 />}  title={box1.items[1].title} text={box1.items[1].text} /></div>
                <div className="w-[23.5%] b1115:w-[49%] b1115:sm:w-[100%] z-40 ml-[2%] b1115:mt-4 sm:ml-0"><WhyNews icon={<Icon2 />}  title={box1.items[2].title} text={box1.items[2].text} /></div>
                <div className="w-[23.5%] b1115:w-[49%] b1115:sm:w-[100%] z-40 b1115:mt-4"><WhyNews icon={<Icon1 />} title={box1.items[3].title} text={box1.items[3].text} /></div>

            </div>
        </div>
    )
}

export default MainBottom1;