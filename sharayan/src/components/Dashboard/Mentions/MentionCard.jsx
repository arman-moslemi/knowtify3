import { Telegram, YoutubeIcon, Twitter,Share,Comment,Like } from "../../../assets/icon";

import { useState } from "react";
import {FillHeart , EmptyHeart} from "../../../assets/icon/index"
const MentionCard = ({
    imageSrc,
    title,
    text,
    socialName,
    follower,
    influence,
    date,
    time,
    emotion
}) => {
    // وضعیت لایک
    const [isLiked, setIsLiked] = useState(false);

    // تغییر وضعیت لایک
    const handleLikeClick = () => {
        setIsLiked((prev) => !prev); // تغییر وضعیت لایک (خالی یا پر)
    };

    // تنظیم رنگ پس‌زمینه بر اساس مقدار emotion
    const emotionColor = emotion === "مثبت" ? "bg-[#0f9d26]" : emotion === "منفی" ? "bg-red-500" : "bg-gray-500"; 

    return (
        <div className="flex flex-col border-dashed border border-[#e6e6e6] rounded-md  w-[100%] my-4">
            <div className="flex items-center justify-between p-4 border-dashed border-b border-[#e6e6e6]">
                <div className="flex items-center">
                    <div className="bg-lightYellow w-[40px] h-[40px] rounded-full flex justify-center items-center ml-2">
                        {imageSrc === "Telegram" && <Telegram width="25px" height="25px" />}
                        {imageSrc === "Twitter" && <Twitter width="100px" height="100px" />}
                        {imageSrc === "Youtube" && <YoutubeIcon width="100px" height="100px" />}
                    </div>
                    <div className="flex flex-col">
                        <span className="font-IRANYekanExtra text-sm text-secondColor mb-2">
                            {title}
                        </span>
                        <div className="flex items-center">
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                                {socialName}
                            </span>
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                                {follower}
                            </span>
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                                {influence}
                            </span>
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                                {date}
                            </span>
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                                {time}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center">
                    {/* تغییر آیکون قلب به پر یا خالی بر اساس وضعیت لایک */}
                    <div className="cursor-pointer" onClick={handleLikeClick}>
                        {isLiked ? (
                            <EmptyHeart />  // اگر لایک شده بود، قلب پر قرمز
                        ) : (
                            <FillHeart />  // اگر لایک نشده بود، قلب خالی
                        )}
                    </div>
                    <div className={`w-[70px] h-[25px] rounded-full ${emotionColor} flex items-center justify-center mr-3`}>
                        <span className="font-IRANYekanBold text-sm text-white">
                            {emotion}
                        </span>
                    </div>
                </div>
            </div>
            <div className="p-4 border-dashed border-b border-[#e6e6e6]">
                <p className="font-IRANYekanMedium text-black text-justify text-sm leading-6">{text}</p>
            </div>
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <Comment/>
                    <span className="text-sm font-IRANYekanBold text-[#c1c1c1]">
                       
                    </span>
                </div>
            </div>
        </div>
    );
};

export default MentionCard;
