import React, { useState, useEffect } from "react";
import { ButtonMain } from "../../../components";
import Right from "../../../assets/icon/User/Right";
import Left from "../../../assets/icon/User/Left2";
import { useNavigate } from "react-router-dom"; // ⬅️ add this
import { axiosReq } from "../../../commons/axiosReq";
import { RegisterRowTitles, RegisterRowOrder, RegisterRowSpecialOrder, MainModal, RegisterRowOrderModal, RegisterRowSpecialModal } from "../../../components";
import Thing10 from "../../../assets/icon/User/Thing10";
import { useTranslation } from "react-i18next";
const RegisterMain = () => {
 const { t, i18n } = useTranslation("registerTable");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
    const navigate = useNavigate(); // ⬅️ to redirect user

    const [showBronzeModal, setShowBronzeModal] = useState(false);
    const [showSilverModal, setShowSilverModal] = useState(false);
    const [showGoldModal, setShowGoldModal] = useState(false);
    const [showDiamondModal, setShowDiamondModal] = useState(false);
    const [showSpecialModal, setShowSpecialModal] = useState(false);
    const [personalization, setPersonalization] = useState(false);
    const [days, setDays] = useState(null); // ⬅️ state for days

    const collection = [
        {
            title: "bronze",
           // monthlyPrice: "1.5 میلیون",
            topicNumber: "2",
            keywordNumber: "3",
            mentionNumber: "3000",
            reportNumber: "5",
            mentionsUpdateTime: isFA ? "هر 6 ساعت" : "Every 6 hours",
            chatbotAnswers: "10",
            chartAnalysis: true,
            smartAnalysis:false,
            platformFiltering: true,
            dateFiltering:true,
            sentimentFiltering: true,
            sentimentAnalysis: true,
            hashtagCloud: true,
            wordCloud: true,
            competitorsComparison: false,
            similarMentions: false,
            intelligentPoll: false,
            authorAnalysis: false,

            reportCustomization: false,
            
            modal: setShowBronzeModal,

        },
        {
            title: "silver",
           // monthlyPrice: "3.5 میلیون",
            topicNumber: "4",
            keywordNumber: "5",
            mentionNumber: "6000",
            reportNumber: "10",
            mentionsUpdateTime: isFA ? "هر 1 ساعت" : "Every 1 hours",
            chatbotAnswers: "50",
            chartAnalysis: true,
            smartAnalysis:false,
            platformFiltering: true,
            dateFiltering:true,
            sentimentFiltering: true,
            sentimentAnalysis: true,
            hashtagCloud: true,
            wordCloud: true,
            competitorsComparison: true,
            similarMentions: true,
            intelligentPoll: false,
            authorAnalysis: false,

            reportCustomization: false,
            modal: setShowSilverModal,
        },
        {
            title: "gold",
           // monthlyPrice: "6 میلیون",
            topicNumber: "6",
            keywordNumber: "10",
            mentionNumber: "12000",
            reportNumber: "20",
            mentionsUpdateTime: isFA ? "لحظه‌ای" : "Real-time",
            chatbotAnswers: "150",
            chartAnalysis: true,
            smartAnalysis:true,
            platformFiltering: true,
            dateFiltering:true,
            sentimentFiltering:true ,
            sentimentAnalysis: true,
            hashtagCloud: true,
            wordCloud: true,
            competitorsComparison: true,
            similarMentions: true,
            intelligentPoll: true,
            authorAnalysis: true,

            reportCustomization: true,
            modal: setShowGoldModal,
        },

    ];



    const buySubscriptionBronze = async () => {
        if (days) {

            try {

                const response = await axiosReq(`account`, "post",
                    {
                        account_type: "bronze",
                        account_duration: days,

                    }
                );
                console.log("Response from API:");
                console.log(response);

                if (response?.status === 200 || response?.status === 204) {

                    console.log('okkkkk');
                    setDays(null);
                    setShowBronzeModal(false);
                    navigate("/dashboard/projects");

                }

            } catch (err) {
                console.error(err);
                alert(t('error'));
            }
        }
    };
    const buySubscriptionSilver = async () => {
        if (days) {

            try {

                const response = await axiosReq(`account`, "post",
                    {
                        account_type: "silver",
                        account_duration: days,

                    }
                );
                console.log("Response from API:");
                console.log(response);

                if (response?.status === 200 || response?.status === 204) {

                    console.log('okkkkk');
                    setDays(null);
                    setShowSilverModal(false);
                    navigate("/dashboard/projects");

                }

            } catch (err) {
                console.error(err);
                alert(t('error'));
            }
        }
    };
    const buySubscriptionGold = async () => {
        if (days) {

            try {

                const response = await axiosReq(`account`, "post",
                    {
                        account_type: "golden",
                        account_duration: days,

                    }
                );
                console.log("Response from API:");
                console.log(response);

                if (response?.status === 200 || response?.status === 204) {

                    console.log('okkkkk');
                    setDays(null);
                    setShowGoldModal(false);
                    navigate("/dashboard/projects");

                }

            } catch (err) {
                console.error(err);
                alert(t('error'));
            }
        }
    };
    const buySubscriptionDiamond = () => {
        setShowDiamondModal(false);
    }
    const buySubscriptionSpecial = () => {
        setShowSpecialModal(false);
    }

    const [startIndex, setStartIndex] = useState(0);

    const [itemsPerPage, setItemsPerPage] = useState(4);

    useEffect(() => {
        const updateItemsPerPage = () => {
            if (window.innerWidth < 1336 && window.innerWidth > 940) {
                setItemsPerPage(2);
            } else {
                if (window.innerWidth <= 940) {
                    setItemsPerPage(1);
                }
                else {
                    setItemsPerPage(3);
                }
            }
        };

        updateItemsPerPage();
        window.addEventListener('resize', updateItemsPerPage);

        return () => {
            window.removeEventListener('resize', updateItemsPerPage);
        };
    }, []);

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         setStartIndex((prevIndex) => (prevIndex + itemsPerPage) % collection?.length);
    //     }, 8000);

    //     return () => clearInterval(interval);
    // }, [itemsPerPage, collection?.length]);

    const handleNext = () => {
        setStartIndex((prevIndex) => (prevIndex + 1) % collection.length);
    };

    const handlePrev = () => {
        setStartIndex((prevIndex) => (prevIndex - 1 + collection.length) % collection.length);
    };

    const displayedItems = collection?.slice(startIndex, startIndex + itemsPerPage).concat(
        collection?.slice(0, Math.max(0, (startIndex + itemsPerPage) - collection.length))
    );


    return (
        <div dir={dir } className="relative pt-[46px] md:pt-[35px] px-[50px] md:px-[15px] pb-[300px] md:pb-[100px] bg-ThingPic3-bg bg-no-repeat bg-[left_bottom_8rem] ">
            <div className="mb-[32px] md:mb-0">
                <p className={` text-[20px] mb-[10px] ${isFA ? "font-IRANYekanExtra" : "font-EnglishTitle"}`}>{t('page.title')}</p>
                <p className={`${isFA ? "font-IRANYekanBold" : "font-EnglishFont"} text-[18px]`}>{t('page.subtitle')}</p>
            </div>
            <div className="flex xs:justify-between">
                <div className="w-[320px] minxl:w-[318px] minxl:md:w-[310px] minxl:md:xs:w-[340px] minxl:mt-[72px] minxl:sm:mt-[88px] minxl:sm:xs:mt-[328px] minxl:sm:xs:y408:mt-[318px] minxl:sm:xs:y408:u390:mt-[302px] minxl:sm:xs:y408:u390:q339:mt-[240px] ml-[2%]">
                    <div className="w-full flex justify-center xs:hidden mb-[80px]"><Thing10 /></div>
                    <div className="w-full"><RegisterRowTitles /></div>
                </div>
                <div className="w-[74%] xs:w-[120px] mt-[78px]">
                    <div className="w-[100%] mb-10 sm:mb-14 sm:xs:mb-8 hidden minxl:flex justify-end">
                        <div className={` ${personalization ? 'hidden' : 'flex'} xs:flex-col items-center`}>
                            <button onClick={() => setPersonalization(true)} className="w-[120px] hidden sm:flex justify-center items-center text-white rounded-md font-IRANYekanBold text-[16px] h-[43px] ml-[12px] xs:ml-0 xs:mb-4 bg-gradient-to-l from-speciale to-specials">{t('buttons.personalize')}</button>
                            <div className="flex">
                                <div className="w-[43px] h-[43px] ml-[6px]"><ButtonMain btFunction={handlePrev} ><div className="flex justify-center"><Right /></div></ButtonMain></div>
                                <div className="w-[43px] h-[43px]"><ButtonMain btFunction={handleNext} color={"secondColor"}><div className="flex justify-center"><Left /></div></ButtonMain></div>
                            </div>
                        </div>
                        <div className={` ${personalization ? 'flex' : ' hidden '}`}>
                            <button onClick={() => setPersonalization(false)} className="w-[120px] hidden sm:flex justify-center items-center text-white rounded-md font-IRANYekanBold text-[16px] h-[43px] ml-[12px] bg-mainColor">{t('buttons.plans')}</button>
                        </div>
                    </div>
                    <div className="flex justify-center pl-4 xs:justify-end ">

                        {displayedItems?.map((collection) => (
                            <>
                                {/* <div className="w-[18%] mr-[1%] ml-[2%]"><RegisterRowOrder setShowModal={setShowBronzeModal} data={collection} /></div>

                    <div className="w-[18%] ml-[2%]"><RegisterRowOrder setShowModal={setShowSilverModal} data={collection} /></div>

                    <div className="w-[18%] ml-[2%]"><RegisterRowOrder setShowModal={setShowGoldModal} data={collection} /></div> */}

                                <div className={`w-[18%] ${personalization ? 'sm:hidden' : 'sm:flex'} minxl:w-[30%] minxl:z940:w-[48%] minxl:z940:sm:w-[95%] minxl:z940:sm:xs:w-[100%] sm:mr-[2%] ml-[2%]`}>
                                    <RegisterRowOrder setShowModal={collection.modal} data={collection} /></div>

                            </>
                        ))}

                        <div className={`w-[18%] ${personalization ? 'sm:flex' : 'sm:hidden'} minxl:w-[30%] minxl:z940:w-[48%] minxl:z940:sm:w-[95%] ml-[1%]`}><RegisterRowSpecialOrder setShowModal={setShowSpecialModal} /></div>
                    </div>
                </div>
            </div>

            {showBronzeModal ?
             <MainModal w={'22%'} title={t('modals.buy_title1')} buttonName={t('buttons.buy')} setShowModal={setShowBronzeModal}
              modalFunction={buySubscriptionBronze}><RegisterRowOrderModal setDays={setDays} /></MainModal> : null}
            {showSilverModal ? <MainModal w={'22%'} title={t('modals.buy_title2')} buttonName={t('buttons.buy')} setShowModal={setShowSilverModal} modalFunction={buySubscriptionSilver} ><RegisterRowOrderModal setDays={setDays} /></MainModal> : null}
            {showGoldModal ? <MainModal w={'22%'} title={t('modals.buy_title3')} buttonName={t('buttons.buy')} setShowModal={setShowGoldModal} modalFunction={buySubscriptionGold} ><RegisterRowOrderModal setDays={setDays} /></MainModal> : null}
            {showSpecialModal ? <MainModal w={'22%'} title={t('modals.special_title')} buttonName={t('buttons.submit_request')} setShowModal={setShowSpecialModal} modalFunction={buySubscriptionSpecial} ><RegisterRowSpecialModal /></MainModal> : null}

        </div>
    )
}

export default RegisterMain;