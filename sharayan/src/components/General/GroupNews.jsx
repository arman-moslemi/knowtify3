import {SmallNews} from "../../components";
import { Outlet, Link } from "react-router-dom";

const GroupNews = (props) => {
    return(
        <div className="px-[42px] w-[100%] py-1 flex items-center justify-between">
            {props.left === true ?
            <div className="w-[50%] flex justify-center items-center"><div>{props.pic}</div></div>
            :
            null
            }
            <div className="w-[50%] flex flex-col justify-center">
                <div className="flex items-center mb-[14px]">
                    <div className="w-[23px] h-[10px] rounded-[50px] bg-mainColor ml-[5px]"></div>
                    <div className="w-[10px] h-[10px] rounded-full bg-mainColor ml-[10px]"></div>
                    <Link to={props.link}><p className="text-[30px] text-textColor font-IRANYekanExtra pb-1">{props.title}</p></Link>
                </div>
                <div className="pr-[48px]">
                    <p className="text-[20px] text-textColor text-justify font-IRANYekanBold mb-[38px]">{props.text}</p>
                    <div className="mb-[40px]"><SmallNews textPx={"20px"} title={props.collection[0].title} text={props.collection[0].text} icon={props.collection[0].icon}/></div>
                    <div className="mb-[40px]"><SmallNews textPx={"20px"} title={props.collection[1].title} text={props.collection[1].text} icon={props.collection[1].icon}/></div>
                    {[...props.collection].length > 2 ?
                    <div><SmallNews textPx={"20px"} title={props.collection[2].title} text={props.collection[2].text} icon={props.collection[2].icon}/></div> 
                    :
                    null
                    } 
                </div>
            </div>
            {props.left === true ?
            null
            :
            <div className="w-[50%] flex justify-center items-center"><div>{props.pic}</div></div>
            }
        </div>
    )
}

export default GroupNews;