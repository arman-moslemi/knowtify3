import React, { useState, useEffect } from "react";
import { ButtonMain } from "../../../components";
import Right from "../../../assets/icon/User/Right";
import Left from "../../../assets/icon/User/Left2";
import { useNavigate } from "react-router-dom"; // ⬅️ add this
import { axiosReq } from "../../../commons/axiosReq";
import { RegisterRowTitles, RegisterRowOrder, RegisterRowSpecialOrder, MainModal, RegisterRowOrderModal, RegisterRowSpecialModal } from "../../../components";
import Thing10 from "../../../assets/icon/User/Thing10";
import { useTranslation } from "react-i18next";
import { defaultLanguage } from "../../../commons/inFormTypes";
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
    const [bronzeData, setBronzeData] = useState({
        "topics_number": "",
        "key_words_number": "",
        "mentions_number": "",
        "reports_number": "",
        "mentions_update_time": "",
        "chat_bot_answers": "",
        "chart_analysis": false,
        "ai_driven_features": false,
        "platform_filtering": false,
        "date_filtering": false,
        "sentiment_filtering": false,
        "sentiment_analysis": false,
        "hashtag_cloud": false,
        "words_cloud": false,
        "competitors_comparison": false,
        "similar_mentions": false,
        "intelligent_polling": false,
        "author_analysis": false,
        "report_customization": false,
        "monthly_cost": "",
        "three_months_discount": "",
        "yearly_discount": "",
        "account_type": "",
    });
    const [silverData, setSilverData] = useState({
        "topics_number": "",
        "key_words_number": "",
        "mentions_number": "",
        "reports_number": "",
        "mentions_update_time": "",
        "chat_bot_answers": "",
        "chart_analysis": false,
        "ai_driven_features": false,
        "platform_filtering": false,
        "date_filtering": false,
        "sentiment_filtering": false,
        "sentiment_analysis": false,
        "hashtag_cloud": false,
        "words_cloud": false,
        "competitors_comparison": false,
        "similar_mentions": false,
        "intelligent_polling": false,
        "author_analysis": false,
        "report_customization": false,
        "monthly_cost": "",
        "three_months_discount": "",
        "yearly_discount": "",
        "account_type": "",
    });
    const [goldenData, setGoldenData] = useState({
        "topics_number": "",
        "key_words_number": "",
        "mentions_number": "",
        "reports_number": "",
        "mentions_update_time": "",
        "chat_bot_answers": "",
        "chart_analysis": false,
        "ai_driven_features": false,
        "platform_filtering": false,
        "date_filtering": false,
        "sentiment_filtering": false,
        "sentiment_analysis": false,
        "hashtag_cloud": false,
        "words_cloud": false,
        "competitors_comparison": false,
        "similar_mentions": false,
        "intelligent_polling": false,
        "author_analysis": false,
        "report_customization": false,
        "monthly_cost": "",
        "three_months_discount": "",
        "yearly_discount": "",
        "account_type": "",
    });



    const normalizeBooleans = (obj) => {
        return Object.fromEntries(
            Object.entries(obj).map(([k, v]) => [
                k,
                v === "true" ? true : v === "false" ? false : v,
            ])
        );
    };

    const getBronzeData = async () => {
        try {
            const response = await axiosReq(`account/type/bronze`, "get");
            console.log('bronze');
            console.log(response.data);
            if (response?.status === 200 || response?.status === 204) {
                const normalized = normalizeBooleans(response?.data || {});
                setBronzeData((prev) => ({ ...prev, ...normalized }));
            }
        } catch (error) {
            console.error("Error fetching bronze data:", error);
        }
    };
    const getSilverData = async () => {
        try {
            const response = await axiosReq(`account/type/silver`, "get");
            console.log('silver');
            console.log(response.data);
            if (response?.status === 200 || response?.status === 204) {
                const normalized = normalizeBooleans(response?.data || {});
                setSilverData((prev) => ({ ...prev, ...normalized }));
            }
        } catch (error) {
            console.error("Error fetching silver data:", error);
        }
    };
    const getGoldenData = async () => {
        try {
            const response = await axiosReq(`account/type/golden`, "get");
            console.log('golden');
            console.log(response.data);
            if (response?.status === 200 || response?.status === 204) {
                const normalized = normalizeBooleans(response?.data || {});
                setGoldenData((prev) => ({ ...prev, ...normalized }));
            }
        } catch (error) {
            console.error("Error fetching golden data:", error);
        }
    };

    useEffect(() => {
        getBronzeData();
        getSilverData();
        getGoldenData();
    }, []);

    const collection = [
        {
            title: "bronze",
            topicNumber: bronzeData.topics_number,
            keywordNumber: bronzeData.key_words_number,
            mentionNumber: bronzeData.mentions_number,
            reportNumber: bronzeData.reports_number,
            mentionsUpdateTime: isFA ? `هر ${bronzeData.mentions_update_time} ساعت` : `Every ${bronzeData.mentions_update_time} hour`,
            chatbotAnswers: bronzeData.chat_bot_answers,
            chartAnalysis: bronzeData.chart_analysis,
            smartAnalysis: bronzeData.ai_driven_answers,
            platformFiltering: bronzeData.platform_filtering,
            dateFiltering: bronzeData.date_filtering,
            sentimentFiltering: bronzeData.sentiment_filtering,
            sentimentAnalysis: bronzeData.sentiment_analysis,
            hashtagCloud: bronzeData.hashtag_cloud,
            wordCloud: bronzeData.words_cloud,
            competitorsComparison: bronzeData.competitors_comparison,
            similarMentions: bronzeData.similar_mentions,
            intelligentPoll: bronzeData.intelligent_polling,
            authorAnalysis: bronzeData.author_analysis,
            reportCustomization: bronzeData.report_customization,
            monthly_cost: defaultLanguage == "fa" ? bronzeData.monthly_cost : bronzeData.monthly_cost * 25 * 0.000001,
            three_months_cost: defaultLanguage == "fa" ? bronzeData.three_months_cost : bronzeData.three_months_cost * 25 * 0.000001,
            three_months_discount: bronzeData.three_months_discount,
            three_months_discounted_cost: defaultLanguage == "fa" ? bronzeData.three_months_discounted_cost : bronzeData.three_months_discounted_cost * 25 * 0.000001,
            yearly_cost: defaultLanguage == "fa" ? bronzeData.yearly_cost : 25 * 0.000001 * bronzeData.yearly_cost,
            yearly_discount: bronzeData.yearly_discount,
            yearly_discounted_cost: defaultLanguage == "fa" ? bronzeData.yearly_discounted_cost : bronzeData.yearly_discounted_cost * 25 * 0.000001,
            modal: setShowBronzeModal,
        },
        {
            title: "silver",
            topicNumber: silverData.topics_number,
            keywordNumber: silverData.key_words_number,
            mentionNumber: silverData.mentions_number,
            reportNumber: silverData.reports_number,
            mentionsUpdateTime: isFA ? `هر ${silverData.mentions_update_time} ساعت` : `Every ${silverData.mentions_update_time} hour`,
            chatbotAnswers: silverData.chat_bot_answers,
            chartAnalysis: silverData.chart_analysis,
            smartAnalysis: silverData.ai_driven_answers,
            platformFiltering: silverData.platform_filtering,
            dateFiltering: silverData.date_filtering,
            sentimentFiltering: silverData.sentiment_filtering,
            sentimentAnalysis: silverData.sentiment_analysis,
            hashtagCloud: silverData.hashtag_cloud,
            wordCloud: silverData.words_cloud,
            competitorsComparison: silverData.competitors_comparison,
            similarMentions: silverData.similar_mentions,
            intelligentPoll: silverData.intelligent_polling,
            authorAnalysis: silverData.author_analysis,
            reportCustomization: silverData.report_customization,
            monthly_cost: defaultLanguage == "fa" ? silverData.monthly_cost : 25 * 0.000001 * silverData.monthly_cost,
            three_months_cost: defaultLanguage == "fa" ? silverData.three_months_cost : 25 * 0.000001 * silverData.three_months_cost,
            three_months_discount: silverData.three_months_discount,
            three_months_discounted_cost: defaultLanguage == "fa" ? silverData.three_months_discounted_cost : 25 * 0.000001 * silverData.three_months_discounted_cost,
            yearly_cost: defaultLanguage == "fa" ? silverData.yearly_cost : 25 * 0.000001 * silverData.yearly_cost,
            yearly_discount: silverData.yearly_discount,
            yearly_discounted_cost: defaultLanguage == "fa" ? silverData.yearly_discounted_cost : 25 * 0.000001 * silverData.yearly_discounted_cost,
            modal: setShowSilverModal,
        },
        {
            title: "gold",
            topicNumber: goldenData.topics_number,
            keywordNumber: goldenData.key_words_number,
            mentionNumber: goldenData.mentions_number,
            reportNumber: goldenData.reports_number,
            mentionsUpdateTime: isFA ? `هر ${goldenData.mentions_update_time} ساعت` : `Every ${goldenData.mentions_update_time} hour`,
            chatbotAnswers: goldenData.chat_bot_answers,
            chartAnalysis: goldenData.chart_analysis,
            smartAnalysis: goldenData.ai_driven_answers,
            platformFiltering: goldenData.platform_filtering,
            dateFiltering: goldenData.date_filtering,
            sentimentFiltering: goldenData.sentiment_filtering,
            sentimentAnalysis: goldenData.sentiment_analysis,
            hashtagCloud: goldenData.hashtag_cloud,
            wordCloud: goldenData.words_cloud,
            competitorsComparison: goldenData.competitors_comparison,
            similarMentions: goldenData.similar_mentions,
            intelligentPoll: goldenData.intelligent_polling,
            authorAnalysis: goldenData.author_analysis,
            reportCustomization: goldenData.report_customization,
            monthly_cost: defaultLanguage == "fa" ? goldenData.monthly_cost : 25 * 0.000001 * goldenData.monthly_cost,
            three_months_cost: defaultLanguage == "fa" ? goldenData.three_months_cost : 25 * 0.000001 * goldenData.three_months_cost,
            three_months_discount: goldenData.three_months_discount,
            three_months_discounted_cost: defaultLanguage == "fa" ? goldenData.three_months_discounted_cost : 25 * 0.000001 * goldenData.three_months_discounted_cost,
            yearly_cost: defaultLanguage == "fa" ? goldenData.yearly_cost : 25 * 0.000001 * goldenData.yearly_cost,
            yearly_discount: goldenData.yearly_discount,
            yearly_discounted_cost: defaultLanguage == "fa" ? goldenData.yearly_discounted_cost : 25 * 0.000001 * goldenData.yearly_discounted_cost,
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
                    navigate("/");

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
                    navigate("/");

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
                    navigate("/");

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
                setItemsPerPage(3);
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
        <div dir={dir} className="relative pt-[46px] md:pt-[35px] px-[50px] minxl:px-[5px] pb-[300px] md:pb-[100px] bg-ThingPic3-bg bg-no-repeat bg-[left_bottom_8rem] ">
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
                            <div className={`flex ${isFA ? "flex-row" : "flex-row-reverse"}`}>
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

                                <div className={`w-[18%] ${personalization ? 'sm:hidden' : 'sm:flex'} minxl:w-[20%] minxl:z940:w-[48%] minxl:z940:sm:w-[95%] minxl:z940:sm:xs:w-[100%] sm:mr-[2%] ml-[2%]`}>
                                    <RegisterRowOrder setShowModal={collection.modal} data={collection} /></div>

                            </>
                        ))}

                        <div className={`w-[18%]  ${personalization ? 'sm:flex' : 'sm:hidden'} minxl:w-[20%] minxl:z940:w-[48%] minxl:z940:sm:w-[95%] ml-[1%]`}><RegisterRowSpecialOrder setShowModal={setShowSpecialModal} /></div>
                    </div>
                </div>
            </div>

            {showBronzeModal ?
                <MainModal w={'22%'} title={t('modals.buy_title1')} buttonName={t('buttons.buy')} setShowModal={setShowBronzeModal}
                    modalFunction={buySubscriptionBronze}><RegisterRowOrderModal setDays={setDays} data={collection[0]} /></MainModal> : null}
            {showSilverModal ? <MainModal w={'22%'} title={t('modals.buy_title2')} buttonName={t('buttons.buy')} setShowModal={setShowSilverModal} modalFunction={buySubscriptionSilver} ><RegisterRowOrderModal setDays={setDays} data={collection[1]} /></MainModal> : null}
            {showGoldModal ? <MainModal w={'22%'} title={t('modals.buy_title3')} buttonName={t('buttons.buy')} setShowModal={setShowGoldModal} modalFunction={buySubscriptionGold} ><RegisterRowOrderModal setDays={setDays} data={collection[2]} /></MainModal> : null}
            {showSpecialModal ? <MainModal w={'22%'} title={t('modals.special_title')} buttonName={t('buttons.submit_request')} setShowModal={setShowSpecialModal} modalFunction={buySubscriptionSpecial} ><RegisterRowSpecialModal /></MainModal> : null}

        </div>
    )
}

export default RegisterMain;