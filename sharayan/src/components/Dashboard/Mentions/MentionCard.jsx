import { Telegram, YoutubeIcon, Twitter, Share, Comment, Like, TagsIcon, Instagram, WebIcon } from "../../../assets/icon";
import { FaTrash, FaPlus } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import { FillHeart, EmptyHeart } from "../../../assets/icon/index"
import MainModal from "../../../components/General/MainModal"
import { InputWithIcon } from "../../General";
import { Link } from "react-router-dom";
const MentionCard = ({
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
            <div className="flex items-center justify-between p-4 border-dashed border-b border-[#e6e6e6]">
                <div className="flex items-center">
                    <div className="bg-lightYellow w-[40px] h-[40px] rounded-full flex justify-center items-center ml-2">
                        {imageSrc === "telegram" && <Telegram width="25px" height="25px" />}
                        {imageSrc === "twitter" && <Twitter width="25px" height="25px" />}
                        {imageSrc === "youtube" && <YoutubeIcon width="25px" height="25px" />}
                        {imageSrc === "instagram" && <Instagram width="25px" height="25px" />}
                        {imageSrc === "webIcon" && <WebIcon width="25px" height="25px" />}

                    </div>
                    <div className="flex flex-col">
                        <span className="font-IRANYekanExtra text-sm text-secondColor mb-2">
                            {title}
                        </span>
                        <div className="flex items-center md:flex-wrap">
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                                {socialName}
                            </span>
                            {/* <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                                {follower}
                            </span> */}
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
                            <FillHeart />  // اگر لایک شده بود، قلب پر قرمز
                        ) : (
                            <EmptyHeart />  // اگر لایک نشده بود، قلب خالی
                        )}
                    </div>
                    <div className={`w-[70px] h-[25px] rounded-full ${emotionColor} flex items-center justify-center mr-3`}>
                        <span className="font-IRANYekanBold text-sm text-white">
                            {emotion == "neutral" ? "خنثی" : emotion == "postitive" ? "مثبت" : "منفی"}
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

                                <span className="text-sm font-IRANYekanBold text-secondColor  mr-1">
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
                <div className="flex items-center ">
                    <div className="relative">
                        <div className="flex items-center hover:cursor-pointer ml-2 md:ml-0" onClick={toggleTagBox}>
                            <TagsIcon fill="#ffc727" width="15px" height="15px" />
                            <span className="font-IRANYekanBold text-mainColor mr-1 text-sm">
                                تگ ها
                            </span>

                        </div>
                        {isTagBoxVisible && (
                            <div ref={tagBoxRef} className="w-[250px] py-2 bg-white absolute rounded-md shadow-medium-shadow z-10 top-6 left-0 xs:left-[-90px]">
                                <div className="flex flex-wrap px-1 border-b border-dashed border-b-borderGray">
                                    <div className="py-1 px-3 mb-2  bg-lightYellow  rounded-full flex items-center justify-center mx-1">
                                        <span className="text-[10px] text-mainColor font-IRANYekanBold">سیاسی</span>
                                    </div>
                                    <div className="py-1 px-3 mb-2  bg-lightYellow  rounded-full flex items-center justify-center mx-1">
                                        <span className="text-[10px] text-mainColor font-IRANYekanBold">اقتصادی </span>
                                    </div>

                                </div>
                                <div className="flex items-center p-3">

                                    <InputWithIcon placeholder="افزودن تگ جدید" width="80%" height="20px" />
                                    <button
                                        // اضافه کردن تگ به لیست
                                        className="bg-mainColor mr-2 min-w-[40px] w-[40px] h-[40px] hover:cursor-pointer rounded-lg shadow-smallyellow flex justify-center items-center"
                                    >
                                        <FaPlus fill="#fff" fontSize={20} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center hover:cursor-pointer mr-4 md:mr-3" onClick={openModal}>
                        <FaTrash fill="red" fontSize={"15px"} />
                        <span className="font-IRANYekanBold text-red mr-1 text-sm">
                            حذف
                        </span>

                    </div>
                    <div className="flex items-center mr-4 md:mr-3">
                        <input
                            checked={isSelected}
                            onChange={(e) => onSelect(e.target.checked)}
                            type="checkbox"
                            id="checkbox1"
                            className=" h-4 w-4 text-[#c1c1c1] border-midGray rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <label htmlFor="checkbox1" className="flex items-center">

                            <span className="text-secondColor mr-1 font-IRANYekanBold text-sm">
                                انتخاب
                            </span>
                        </label>
                    </div>
                </div>
            </div>
            {/* Modal تایید حذف */}
            {isModalOpen && (
                <MainModal

                    w={"22%"}
                    title={"تأیید حذف"}

                    buttonName={null}
                >
                    <p className="text-center text-black font-IRANYekanMedium my-4">
                        آیا از حذف پیام انتخاب شده اطمینان دارید ؟
                    </p>
                    <div className="flex justify-center mt-4">
                        <button
                            onClick={confirmDelete}
                            className="bg-redBg text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                        >
                            بله
                        </button>
                        <button
                            onClick={closeModal}
                            className="bg-gray-300 text-black px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                        >
                            خیر
                        </button>
                    </div>
                </MainModal>
            )}
        </div>
    );
};

export default MentionCard;
