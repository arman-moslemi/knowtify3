import { Telegram, YoutubeIcon, Twitter, Share, Comment, Like, TagsIcon, Instagram, WebIcon } from "../../../assets/icon";
import { FaTrash, FaPlus } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import { FillHeart, EmptyHeart } from "../../../assets/icon/index"
import MainModal from "../../General/MainModal"
import { InputWithIcon } from "../../General";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
const MentionCardChatBot = ({
    imageSrc,
    title,
    text,
    socialName,
    follower,
    influence,
    date,
    time,
    emotion,
    comment,
    like,
    share,
    onDelete,
    isSelected, onSelect, commentLink
}) => {
     const { t, i18n } = useTranslation("mention");
      const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
    // وضعیت لایک
    const [isLiked, setIsLiked] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isTagBoxVisible, setIsTagBoxVisible] = useState(false);
    const tagBoxRef = useRef(null);
    const toggleTagBox = () => {
        setIsTagBoxVisible(prev => !prev);
    };
    // تغییر وضعیت لایک
    const handleLikeClick = () => {
        setIsLiked((prev) => !prev); // تغییر وضعیت لایک (خالی یا پر)
    };

    // تنظیم رنگ پس‌زمینه بر اساس مقدار emotion
    const emotionColor = emotion === "positive" ? "bg-[#0f9d26]" : emotion === "negative" ? "bg-red" : "bg-midGray";
    const openModal = () => {
        setIsModalOpen(true);
    };

    // بستن modal
    const closeModal = () => {
        setIsModalOpen(false);
    };

    // تایید حذف
    const confirmDelete = () => {
        onDelete(); // فراخوانی تابع حذف منشن
        closeModal(); // بستن modal
    };
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (tagBoxRef.current && !tagBoxRef.current.contains(event.target)) {
                setIsTagBoxVisible(false);  // بسته کردن Box وقتی کاربر خارج از اون کلیک می‌کنه
            }
        };

        // اضافه کردن event listener
        document.addEventListener("mousedown", handleClickOutside);

        // پاک کردن event listener هنگام unmount
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    const isCommentable = imageSrc === "Telegram" || imageSrc === "Instagram";

    return (
        <div className="flex flex-col border-dashed border border-[#e6e6e6] rounded-md  w-[100%] my-4">
            <div className="flex items-center justify-between p-4 border-dashed border-b border-[#e6e6e6] flex-wrap">
            <div className="flex items-center">
                    <div className={`bg-lightYellow w-[40px] min-w-[40px] h-[40px] rounded-full flex justify-center items-center ${isFA ? "ml-2" : "mr-2"} `}>
                        {imageSrc === "telegram" && <Telegram width="25px" height="25px" />}
                        {imageSrc === "twitter" && <Twitter width="25px" height="25px" />}
                        {imageSrc === "youtube" && <YoutubeIcon width="25px" height="25px" />}
                        {imageSrc === "instagram" && <Instagram width="25px" height="25px" />}
                        {imageSrc === "webIcon" && <WebIcon width="25px" height="25px" />}

                    </div>
                    <div className="flex flex-col">
                        <span className={`${isFA ? "font-IRANYekanExtra text-sm" : "font-EnglishFont font-bold text-[16px]"}  text-secondColor mb-2`}>
                            {title}
                        </span>
                        <div className="flex items-center md:flex-wrap">
                            <span className={`${isFA ? "font-IRANYekanBold text-sm" : "font-EnglishFont font-bold"} text-[12px] text-secondColor`}>
                                {socialName}
                            </span>
                            {/* <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                                {follower}
                            </span> */}
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className={`${isFA ? "font-IRANYekanBold text-sm" : "font-EnglishFont font-bold"} text-[12px] text-secondColor`}>
                                {influence}
                            </span>
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className={`${isFA ? "font-IRANYekanBold text-sm" : "font-EnglishFont font-bold"} text-[12px] text-secondColor`}>
                                {date}
                            </span>
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className={`${isFA ? "font-IRANYekanBold text-sm" : "font-EnglishFont font-bold"} text-[12px] text-secondColor`}>
                                {time}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center">
                    {/* تغییر آیکون قلب به پر یا خالی بر اساس وضعیت لایک */}
                  
                    <div className={`w-[70px] h-[25px] rounded-full ${emotionColor} flex items-center justify-center mr-3`}>
                        <span className="font-IRANYekanBold text-sm text-white">
                            {emotion === "neutral" ? t('card.sentiment.neutral') : emotion === "positive" ? t('card.sentiment.positive')  : emotion ==="negative" ? t('card.sentiment.negative') : null}
                        </span>
                    </div>
                </div>
            </div>
            <div className="p-4 md:p-3 border-dashed border-b border-[#e6e6e6]">
                <p className="font-IRANYekanMedium text-black text-justify text-sm leading-6">{text}</p>
            </div>
            <div className="flex items-center justify-between p-4 md:p-2">
                <div className="flex items-center">
                {like === "0" ? null
                        :
                        <>

                            <div className="flex items-center">
                                <Like />

                                <span className={`text-sm ${isFA ? "font-IRANYekanBold  mr-1" : "font-EnglishFont  ml-1"}  text-secondColor `}>
                                    {like}
                                </span>


                            </div>
                        </>
                    }
                    <div className="flex items-center">
                        {like !== "0" && isCommentable ? (
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                        ) : null}

                        {isCommentable && (
                            <div className="flex items-center">
                                <Comment />
                                <span className="text-sm font-IRANYekanBold text-secondColor mr-1">{comment}</span>

                                {/* اگر داخلیه */}
                                <Link
                                    to={commentLink || "#"}
                                    className="font-IRANYekanBold text-mainColor mr-2 text-[12px] hover:cursor-pointer"
                                >
                                    مشاهده کامنت‌ها
                                </Link>


                            </div>
                        )}
                    </div>

                    {/* <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2 "></div>
                 <div className="flex items-center">
                    <Share/>
                    <span className="text-sm font-IRANYekanBold text-secondColor  mr-1">
                       {share}
                    </span>
                </div> */}
                </div>
             
            </div>
          
        </div>
    );
};

export default MentionCardChatBot;
