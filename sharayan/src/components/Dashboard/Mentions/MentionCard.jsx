import { Telegram, YoutubeIcon, Twitter, Share, Comment, Like, TagsIcon, Instagram, WebIcon } from "../../../assets/icon";
import { FaTrash, FaPlus, FaLink } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import { FillHeart, EmptyHeart } from "../../../assets/icon/index"
import Cookies from "universal-cookie";
import MainModal from "../../../components/General/MainModal"
import { InputWithIcon } from "../../General";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { axiosReq } from "../../../commons/axiosReq";
import { FaCaretDown, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import RedditIcon from "../../../assets/icon/dashboard/RedditIcon";
// import Reddit from "../../../assets/icon/dashboard/social/reddit.png";
import telegramPng from "../../../assets/icon/dashboard/social/telegram.png";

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
    authorUrl,
    url,
    like,
    tags,
    mainText,
    tagAll,
    share,
    onDelete,
    isSelected, onSelect, commentLink, isLikeds, id, recheck, setRecheck, likerecheck, setLikeRecheck
}) => {
    const { t, i18n } = useTranslation("mention");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
    // وضعیت لایک
    const [isLiked, setIsLiked] = useState(isLikeds);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isTagBoxVisible, setIsTagBoxVisible] = useState(false);
    const [isTagBoxAdd, setIsTagBoxAdd] = useState(false);
    const [isTagBoxAddOld, setIsTagBoxAddOld] = useState(false);
    const [tagss, setTags] = useState(tags ? tags : []);
    const [tag, setTag] = useState();
    const tagBoxRef = useRef(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showCommentModal, setShowCommentModal] = useState(false);
    const [id2, setId2] = useState(0);
    const [commentData, setCommentData] = useState([]);
    const [expanded, setExpanded] = useState(false);
    const navigate = useNavigate();
    const cookies = new Cookies();

    const getComments = async () => {
        try {

            const response = await axiosReq("mention/comments/" + cookies.get("projectId") + "/" + id2, "get");
            console.log("nmnmnmn")
            console.log(response)

            if ((response?.status === 200 || response?.status === 204)) {
                setCommentData(response.data);
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };


    useEffect(() => {
        getComments();
    }, [showCommentModal, id2]);


    const detailModalFunction = () => {
        setShowDetailModal(false);
    }
    const toggleTagBox = () => {
        setIsTagBoxVisible(prev => !prev);
    };
    const toggleTagBoxAdd = () => {
        setIsTagBoxAdd(prev => !prev);
    };
    const toggleTagBoxAddOld = () => {
        setIsTagBoxAddOld(prev => !prev);
    };
    // تغییر وضعیت لایک
    const handleLikeClick = () => {
        favouriteSet()

        setIsLiked((prev) => !prev); // تغییر وضعیت لایک (خالی یا پر)
    };
    const favouriteSet = async () => {
        try {
            const cookies = new Cookies();
            // const response = await axiosReq("mention/" + state?.project?.id + "/340", "get");
            const response = await axiosReq("mention/" + cookies.get("projectId") + "/" + id, "put", {

                // started_at: "2025-08-26 00:00:00.000",
                favourite: !isLiked,
                tags: tags

            });
            console.log(response)

            if (response?.status === 200 || response?.status === 204) {
                setLikeRecheck(!likerecheck)
            }

        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };
    const tagSet = async (namess) => {
        try {
            const cookies = new Cookies();

            // only add namess if it’s not already in tagss
            const ss = tagss.includes(namess) ? tagss : [...tagss, namess];

            const response = await axiosReq(
                "mention/" + cookies.get("projectId") + "/" + id,
                "put",
                {
                    favourite: isLiked,
                    tags: ss,
                }
            );

            console.log(response);

            if (response?.status === 200 || response?.status === 204) {
                setRecheck(!recheck);
                setIsTagBoxVisible(false);
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };


    const deleteMention = async () => {
        try {
            const cookies = new Cookies();
            // const response = await axiosReq("mention/" + state?.project?.id + "/340", "get");
            const response = await axiosReq("mention/" + cookies.get("projectId") + "/" + id, "delete");
            console.log(response)

            if (response?.status === 200 || response?.status === 204) {
                setRecheck(!recheck)
            }

        } catch (error) {
            console.error("Error fetching user data:", error);
        }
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
        deleteMention(); // فراخوانی تابع حذف منشن
        closeModal(); // بستن modal
    };
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (tagBoxRef.current && !tagBoxRef.current.contains(event.target)) {
                setIsTagBoxVisible(false);  // بسته کردن Box وقتی کاربر خارج از اون کلیک می‌کنه
                setIsTagBoxAdd(false);
            }
        };

        // اضافه کردن event listener
        document.addEventListener("mousedown", handleClickOutside);

        // پاک کردن event listener هنگام unmount
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    const normalizedSrc = (imageSrc || "").toLowerCase();
    const isInstagram = normalizedSrc === "instagram";
    const isTelegram = normalizedSrc === "telegram";
    const isReddit = normalizedSrc === "reddit";
    const isCommentable = (isInstagram || isTelegram) && comment != 0;

    return (
        <div className="flex flex-col border-dashed border border-[#e6e6e6] rounded-md  w-[100%] my-4 ">
            <div className="flex xs:flex-col items-center justify-between p-4 border-dashed border-b border-[#e6e6e6]">
                <div className="flex xs:flex items-center">
                    <div className={`bg-lightYellow w-[40px] min-w-[40px] h-[40px] xs:mb-4 rounded-full flex justify-center items-center ${isFA ? "ml-2" : "mr-2"} `}>
                        {imageSrc === "telegram" && <img src={telegramPng} className="w-[25px] h-[25px]" />}
                        {imageSrc === "twitter" && <Twitter width="25px" height="25px" />}
                        {imageSrc === "youtube" && <YoutubeIcon width="25px" height="25px" />}
                        {imageSrc === "instagram" && <Instagram width="25px" height="25px" />}
                        {imageSrc === "web" && <WebIcon width="25px" height="25px" />}
                        {imageSrc === "reddit" && <RedditIcon width="25px" height="25px" />}

                    </div>
                    <div className="flex flex-col">
                        <span onClick={() => window.open(authorUrl, "_blank", "noopener")} className={`${isFA ? "font-IRANYekanExtra text-sm" : "font-EnglishFont font-bold text-[16px]"} cursor-pointer  text-secondColor mb-2`}>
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
                <div className="flex items-center xs:mt-4">
                    {/* تغییر آیکون قلب به پر یا خالی بر اساس وضعیت لایک */}

                    <div className="cursor-pointer" onClick={handleLikeClick}>

                        {isLikeds ? (
                            <FillHeart />  // اگر لایک شده بود، قلب پر قرمز
                        ) : (
                            <EmptyHeart />  // اگر لایک نشده بود، قلب خالی
                        )}
                    </div>
                    <div className={`w-[70px] h-[25px] rounded-full ${emotionColor} flex items-center justify-center ${isFA ? "mr-3" : "ml-3"}`}>
                        <span className="font-IRANYekanBold text-sm text-white">
                            {emotion == "neutral" ? t("card.sentiment.neutral") : emotion == "positive" ? t("card.sentiment.positive") : t("card.sentiment.negative")}
                        </span>
                    </div>
                </div>
            </div>
            <div className="p-4 md:p-3 border-dashed border-b border-[#e6e6e6]">
                <p className={` ${mainText === text ? 'cursor-default' : 'hover:cursor-pointer'} ${isFA ? "font-IRANYekanMedium text-sm" : "font-EnglishFont text-[16px]"} text-black text-justify leading-6`}>
                    {expanded || mainText === text ? (
                        <>
                            {mainText}
                            {mainText === text ? null :
                                <span
                                    onClick={() => setExpanded(false)}
                                    className="ml-2 mr-1 text-mainColor hover:underline cursor-pointer select-none"
                                    title={isFA ? "کمتر" : "Show less"}
                                >
                                    {isFA ? " مشاهده خلاصه" : "summary"}
                                </span>
                            }
                        </>
                    ) : (
                        <p onClick={() => setExpanded(true)}>
                            {text}
                            <span

                                className="mx-2 text-mainColor font-IRANYekanExtra text-[32px] hover:underline cursor-pointer select-none"
                                title={isFA ? "مشاهده بیشتر" : "Read more"}
                            >
                                …
                            </span>
                        </p>
                    )}
                </p>
            </div>
            <div className="flex  items-center justify-between p-4 md:p-2">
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
                                <span className={`${isFA ? "font-IRANYekanBold" : "font-EnglishFont"} text-sm  text-secondColor mr-1`}>{comment}</span>

                                {/* اگر داخلیه */}
                                <p
                                    onClick={() => { setShowCommentModal(true); setId2(id); }}
                                    className="font-IRANYekanBold text-mainColor mx-4 text-[12px] hover:cursor-pointer"
                                >
                                    {t('card.viewComments')}
                                </p>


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
                <div className="flex q339:flex-col items-center ">
                    <div className="flex items-center hover:cursor-pointer mx-2 md:mr-3" onClick={() => window.open(url, "_blank", "noopener")} >
                        <FaLink fill="#2c3e50" fontSize={"15px"} />
                        <span className="font-IRANYekanBold text-[#2c3e50] mr-1 text-sm">
                            {t('link')}
                        </span>

                    </div>
                    <div className="relative">

                        <div className="flex items-center hover:cursor-pointer mx-2 md:ml-0" onClick={toggleTagBox}>
                            <TagsIcon fill="#ffc727" width="15px" height="15px" />
                            <span className="font-IRANYekanBold text-mainColor mr-1 text-sm">
                                {t('card.tagsLabel')}
                            </span>

                        </div>
                        {isTagBoxVisible && (
                            <div ref={tagBoxRef} className="w-[250px] py-2 bg-white absolute rounded-md shadow-medium-shadow z-10 top-6 left-0 lg:-left-[200%]">
                                <div className="flex flex-wrap px-1 border-b border-dashed border-b-borderGray">
                                    {
                                        tags?.map((item) => {
                                            return (

                                                <div className="py-1 px-3 mb-2  bg-lightYellow  rounded-full flex items-center justify-center mx-1">
                                                    <span className="text-[10px] text-mainColor font-IRANYekanBold">{item} </span>
                                                </div>
                                            )
                                        })
                                    }

                                </div>
                                {!isTagBoxAdd && (<div className="flex items-center p-3">

                                    <button
                                        // اضافه کردن تگ
                                        className="bg-mainColor mx-2 min-w-[40px] w-full h-[40px] hover:cursor-pointer rounded-lg shadow-smallyellow flex justify-center items-center"
                                        onClick={toggleTagBoxAdd}
                                    >
                                        <p className="text-[16px] ml-2 font-IRANYekanExtra text-white">{t("Add Tags")}</p>
                                        <FaPlus fill="#fff" fontSize={20} />
                                    </button>
                                </div>)}
                                {isTagBoxAdd && (<div>
                                    <div className="flex items-center px-3 pt-3 pb-2">

                                        <InputWithIcon onChange={(e) => setTag(e.target.value)} placeholder={t('card.addTagPlaceholder')} height="20px" />
                                        <button
                                            // اضافه کردن تگ به لیست
                                            className="bg-mainColor mr-2 min-w-[40px] w-[40px] h-[40px] hover:cursor-pointer rounded-lg shadow-smallyellow flex justify-center items-center"
                                            onClick={() => tagSet(tag)}
                                        >
                                            <FaPlus fill="#fff" fontSize={20} />
                                        </button>
                                    </div>
                                    <div className="flex items-center px-3 pt-1 pb-2">
                                        <div
                                            className="border border-inputBorder rounded-[5px] w-full h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
                                            onClick={toggleTagBoxAddOld}
                                        >
                                            <span className="text-navbarGray text-[14px]">
                                                {t("Choose Tags")}
                                            </span>
                                            <FaCaretDown fill="#c1c1c1" />
                                        </div>
                                    </div>
                                    {isTagBoxAddOld && (<div className="absolute left-4 mt-0 w-[220px] bg-white rounded-md shadow z-50">
                                        <ul className="max-h-[240px] overflow-auto">
                                            {tagAll?.map((key) => (
                                                <li
                                                    key={key}
                                                    onClick={() => { tagSet(key); setIsTagBoxVisible(false); setIsTagBoxAdd(false); }}
                                                    // onClick={() => handleTimeRangeSelect(key)}
                                                    className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}
                                                >
                                                    {key}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>)}
                                </div>)}
                            </div>
                        )}
                    </div>

                    <div className={`flex items-center hover:cursor-pointer ${isFA ? "mr-2" : "ml-2"} md:mr-3`} onClick={openModal}>
                        <FaTrash fill="red" fontSize={"15px"} />
                        <span className="font-IRANYekanBold text-red mr-1 text-sm">
                            {t('card.deleteLabel')}
                        </span>

                    </div>
                    {/* <div className="flex items-center mr-4 md:mr-3">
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
                    </div> */}
                </div>
            </div>
            {/* Modal تایید حذف */}
            {isModalOpen && (
                <MainModal

                    w={"22%"}
                    title={t('modals.delete.title')}
                    setShowModal={() => setIsModalOpen(false)}
                    buttonName={null}
                >
                    <p className="text-center text-black font-IRANYekanMedium my-4">
                        {t('modals.delete.question')}
                    </p>
                    <div className="flex justify-center mt-4">
                        <button
                            onClick={confirmDelete}
                            className="bg-redBg text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                        >
                            {t('modals.delete.confirm')}
                        </button>
                        <button
                            onClick={closeModal}
                            className="bg-gray-300 text-black px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                        >
                            {t('modals.delete.cancel')}
                        </button>
                    </div>
                </MainModal>
            )}


            {
                showDetailModal ?
                    <MainModal w={'40%'} title={""} setShowModal={setShowDetailModal} modalFunction={detailModalFunction}><p className={`${isFA ? "font-IRANYekanMedium" : "font-EnglishFont"} text-[14px] border-t-[1px] border-borderGray text-justify leading-7 mb-2 pt-4 mt-3`}>{mainText}</p></MainModal>
                    :
                    null
            }
            {
                showCommentModal ?
                    <MainModal w={'40%'} title={t('card.comments')} setShowModal={setShowCommentModal} modalFunction={detailModalFunction}>
                        <div className="h-[680px] overflow-y-scroll pl-2">
                            {commentData ? commentData?.map((item, index) => (
                                <div className="flex flex-col border-dashed border border-[#e6e6e6] rounded-md  w-[100%] my-4 ">
                                    <div className="flex items-center justify-between p-4 border-dashed border-b border-[#e6e6e6]">
                                        <div className="flex items-center">
                                            <div className="flex flex-col">
                                                <span onClick={() => window.open(authorUrl, "_blank", "noopener")} className={`${isFA ? "font-IRANYekanExtra text-sm" : "font-EnglishFont font-bold text-[16px]"}   text-secondColor mb-2`}>
                                                    {item.author_name ? item.author_name : item.author_name == "unknown user" ? "unknown user" : "unknown user"}
                                                </span>
                                                <div className="flex items-center md:flex-wrap">
                                                    <span className={`${isFA ? "font-IRANYekanBold text-sm" : "font-EnglishFont font-bold"} text-[12px] text-secondColor`}>
                                                        {item.published_at?.split("T")[0]}
                                                    </span>
                                                    <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                                                    <span className={`${isFA ? "font-IRANYekanBold text-sm" : "font-EnglishFont font-bold"} text-[12px] text-secondColor`}>
                                                        {item.published_at?.split("T")[1].substring(0, 5)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center">
                                            <div className={`w-[70px] h-[25px] rounded-full ${item.sentiment == "neutral" ? "bg-midGray" : item.sentiment == "positive" ? "bg-[#0f9d26]" : "bg-red"} flex items-center justify-center ${isFA ? "mr-3" : "ml-3"}`}>
                                                <span className="font-IRANYekanBold text-sm text-white">
                                                    {item.sentiment == "neutral" ? t("card.sentiment.neutral") : item.sentiment == "positive" ? t("card.sentiment.positive") : t("card.sentiment.negative")}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4 md:p-3 ">
                                        <p className={` ${isFA ? "font-IRANYekanMedium text-sm" : "font-EnglishFont text-[16px]"} text-black text-justify leading-6`}>
                                            {item.content}
                                        </p>
                                    </div>


                                </div>
                            )) : null}
                        </div>
                    </MainModal>
                    :
                    null
            }
        </div>
    );
};

export default MentionCard;
