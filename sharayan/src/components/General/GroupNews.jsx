import { SmallNews } from "../../components";
import { Outlet, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const GroupNews = (props) => {
    const { i18n } = useTranslation();
        const isEN = (i18n.language || "fa").startsWith("en");
    return (
        <div className="px-[42px] md:px-[17px] w-[100%] py-10 flex xl:flex-col-reverse xl:py-10 items-center justify-between">
            {props.left === true ?
                <div className="w-[50%] flex xl:hidden  justify-center items-center"><div>{props.pic}</div></div>
                :
                null
            }
            <div className="w-[50%] xl:w-[75%] xl:lg:w-[98%] flex flex-col justify-center">
                <div className={`flex items-center mb-[14px]`}>
                    <div className="w-[23px] h-[10px] rounded-[50px] bg-mainColor ml-[5px] c550:hidden"></div>
                    <div className={`w-[10px] h-[10px] rounded-full bg-mainColor ${isEN? "mr-[10px] ml-[10px]" : "mr-[0px] ml-[10px]" } c550:hidden`}></div>
                    <Link to={props.link}><p className={`text-[22px] h800:text-[15px] text-textColor ${isEN ? "font-EnglishTitle" :"font-IRANYekanExtra" } pb-1`}>{props.title}</p></Link>
                </div>
                <div className={`${isEN ? "pl-[48px] md:pl-0" : "pr-[48px]" } md:pr-0`}>
                    <p className="text-[18px] h800:text-[14px] text-textColor text-justify font-IRANYekanBold mb-[38px]">{props.text}</p>
                    <div className="mb-[40px]"><SmallNews textPx={"20px"} title={props.collection[0].title} text={props.collection[0].text} icon={props.collection[0].icon} /></div>
                    <div className="mb-[40px]"><SmallNews textPx={"20px"} title={props.collection[1].title} text={props.collection[1].text} icon={props.collection[1].icon} /></div>
                    {[...props.collection].length > 2 ?
                        <div><SmallNews textPx={"20px"} title={props.collection[2].title} text={props.collection[2].text} icon={props.collection[2].icon} /></div>
                        :
                        null
                    }
                </div>
            </div>
            {props.left === true ?
                <div className="w-[50%] hidden xl:flex justify-center items-center xl:mb-10"><div>{props.pic}</div></div>
                :
                <div className="w-[50%] flex justify-center items-center xl:mb-10"><div>{props.pic}</div></div>
            }
        </div>
    )
}

export default GroupNews;