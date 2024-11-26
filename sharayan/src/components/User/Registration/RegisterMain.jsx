import React, { useState, useEffect } from "react";
import {RegisterRowTitles, RegisterRowOrder, RegisterRowSpecialOrder, MainModal, RegisterRowOrderModal, RegisterRowSpecialModal} from "../../../components";
import Thing10 from "../../../assets/icon/User/Thing10";

const RegisterMain = () => {

    const collection = [
        {
            title: "برنزی",
            monthlyPrice: "125000",
            numberOfContents: "1000",
            numberOfReports: "5",
            numberOfKeywords: "3",
            numberOfTopics: "2",
            updateTime: "12",
            comparisonWithCompetitors: false,
            hashtagAnalysis: true,
            sentimentAnalysis: true,
            bigWords: true,
            similarComments: false,
            influencerAnalysis: false,
            locationAnalysis: false,
            personalization: false,
            marketResponseWithAI: false,
            filterByPlatformAndDate: true,
            filterByEmotionType: true,
            filterByLocationAndGender: false,
        },
        {
            title: "نقره ای",
            monthlyPrice: "125000",
            numberOfContents: "3000",
            numberOfReports: "20",
            numberOfKeywords: "5",
            numberOfTopics: "3",
            updateTime: "6",
            comparisonWithCompetitors: true,
            hashtagAnalysis: true,
            sentimentAnalysis: true,
            bigWords: true,
            similarComments: false,
            influencerAnalysis: false,
            locationAnalysis: true,
            personalization: false,
            marketResponseWithAI: false,
            filterByPlatformAndDate: true,
            filterByEmotionType: true,
            filterByLocationAndGender: false,
        },
        {
            title: "طلایی",
            monthlyPrice: "125000",
            numberOfContents: "10000",
            numberOfReports: "50",
            numberOfKeywords: "10",
            numberOfTopics: "5",
            updateTime: "1",
            comparisonWithCompetitors: true,
            hashtagAnalysis: true,
            sentimentAnalysis: true,
            bigWords: true,
            similarComments: true,
            influencerAnalysis: true,
            locationAnalysis: true,
            personalization: true,
            marketResponseWithAI: false,
            filterByPlatformAndDate: true,
            filterByEmotionType: true,
            filterByLocationAndGender: true,
        },
        {
            title: "الماسی",
            monthlyPrice: "125000",
            numberOfContents: "50000",
            numberOfReports: "100",
            numberOfKeywords: "50",
            numberOfTopics: "10",
            updateTime: "0",
            comparisonWithCompetitors: true,
            hashtagAnalysis: true,
            sentimentAnalysis: true,
            bigWords: true,
            similarComments: true,
            influencerAnalysis: true,
            locationAnalysis: true,
            personalization: true,
            marketResponseWithAI: true,
            filterByPlatformAndDate: true,
            filterByEmotionType: true,
            filterByLocationAndGender: true,
        },
    ];
 
    const [showBronzeModal, setShowBronzeModal] = useState(false);
    const [showSilverModal, setShowSilverModal] = useState(false);
    const [showGoldModal, setShowGoldModal] = useState(false);
    const [showDiamondModal, setShowDiamondModal] = useState(false);
    const [showSpecialModal, setShowSpecialModal] = useState(false);

    return(
        <div className="pt-[46px] px-[50px] pb-[300px] bg-ThingPic3-bg bg-no-repeat bg-[left_bottom_8rem] ">
            <div className="mb-[32px]">
                <p className="font-IRANYekanExtra text-[20px] mb-[10px]">ثبت نام</p>
                <p className="font-IRANYekanBold text-[18px]">ابتدا با توجه به نوع نیاز خود اشتراک مورد نظر خود را انتخاب کنید و یا ویژگی های دلخواه خود را در اشتراک ویژه شخصی سازی کنید.</p>
            </div>
            <div className="flex">
                <div className="w-[20%] ml-[2%]">
                    <div className="w-full flex justify-center mb-[80px]"><Thing10/></div>
                    <div className="w-full"><RegisterRowTitles/></div>
                </div>
                <div className="w-[78%] flex mt-[78px]">

                    <div className="w-[18%] mr-[1%] ml-[2%]"><RegisterRowOrder setShowModal={setShowBronzeModal} title={collection[0].title}
                    monthlyPrice={collection[0].monthlyPrice} numberOfContents={collection[0].numberOfContents}
                    numberOfReports={collection[0].numberOfReports} numberOfKeywords={collection[0].numberOfKeywords}
                    numberOfTopics={collection[0].numberOfTopics} updateTime={collection[0].updateTime}
                    comparisonWithCompetitors={collection[0].comparisonWithCompetitors} hashtagAnalysis={collection[0].hashtagAnalysis}
                    sentimentAnalysis={collection[0].sentimentAnalysis} bigWords={collection[0].bigWords}
                    similarComments={collection[0].similarComments} influencerAnalysis={collection[0].influencerAnalysis}
                    locationAnalysis={collection[0].locationAnalysis} personalization={collection[0].personalization}
                    marketResponseWithAI={collection[0].marketResponseWithAI} filterByPlatformAndDate={collection[0].filterByPlatformAndDate}
                    filterByEmotionType={collection[0].filterByEmotionType} filterByLocationAndGender={collection[0].filterByLocationAndGender}
                    /></div>

                    <div className="w-[18%] ml-[2%]"><RegisterRowOrder setShowModal={setShowSilverModal} title={collection[1].title}
                    monthlyPrice={collection[1].monthlyPrice} numberOfContents={collection[1].numberOfContents}
                    numberOfReports={collection[1].numberOfReports} numberOfKeywords={collection[1].numberOfKeywords}
                    numberOfTopics={collection[1].numberOfTopics} updateTime={collection[1].updateTime}
                    comparisonWithCompetitors={collection[1].comparisonWithCompetitors} hashtagAnalysis={collection[1].hashtagAnalysis}
                    sentimentAnalysis={collection[1].sentimentAnalysis} bigWords={collection[1].bigWords}
                    similarComments={collection[1].similarComments} influencerAnalysis={collection[1].influencerAnalysis}
                    locationAnalysis={collection[1].locationAnalysis} personalization={collection[1].personalization}
                    marketResponseWithAI={collection[1].marketResponseWithAI} filterByPlatformAndDate={collection[1].filterByPlatformAndDate}
                    filterByEmotionType={collection[1].filterByEmotionType} filterByLocationAndGender={collection[1].filterByLocationAndGender}
                    /></div>

                    <div className="w-[18%] ml-[2%]"><RegisterRowOrder setShowModal={setShowGoldModal} title={collection[2].title}
                    monthlyPrice={collection[2].monthlyPrice} numberOfContents={collection[2].numberOfContents}
                    numberOfReports={collection[2].numberOfReports} numberOfKeywords={collection[2].numberOfKeywords}
                    numberOfTopics={collection[2].numberOfTopics} updateTime={collection[2].updateTime}
                    comparisonWithCompetitors={collection[2].comparisonWithCompetitors} hashtagAnalysis={collection[2].hashtagAnalysis}
                    sentimentAnalysis={collection[2].sentimentAnalysis} bigWords={collection[2].bigWords}
                    similarComments={collection[2].similarComments} influencerAnalysis={collection[2].influencerAnalysis}
                    locationAnalysis={collection[2].locationAnalysis} personalization={collection[2].personalization}
                    marketResponseWithAI={collection[2].marketResponseWithAI} filterByPlatformAndDate={collection[2].filterByPlatformAndDate}
                    filterByEmotionType={collection[2].filterByEmotionType} filterByLocationAndGender={collection[2].filterByLocationAndGender}
                    /></div>

                    <div className="w-[18%] ml-[2%]"><RegisterRowOrder setShowModal={setShowDiamondModal} title={collection[3].title}
                    monthlyPrice={collection[3].monthlyPrice} numberOfContents={collection[3].numberOfContents}
                    numberOfReports={collection[3].numberOfReports} numberOfKeywords={collection[3].numberOfKeywords}
                    numberOfTopics={collection[3].numberOfTopics} updateTime={collection[3].updateTime}
                    comparisonWithCompetitors={collection[3].comparisonWithCompetitors} hashtagAnalysis={collection[3].hashtagAnalysis}
                    sentimentAnalysis={collection[3].sentimentAnalysis} bigWords={collection[3].bigWords}
                    similarComments={collection[3].similarComments} influencerAnalysis={collection[3].influencerAnalysis}
                    locationAnalysis={collection[3].locationAnalysis} personalization={collection[3].personalization}
                    marketResponseWithAI={collection[3].marketResponseWithAI} filterByPlatformAndDate={collection[3].filterByPlatformAndDate}
                    filterByEmotionType={collection[3].filterByEmotionType} filterByLocationAndGender={collection[3].filterByLocationAndGender}
                    /></div>

                    <div className="w-[18%] ml-[1%]"><RegisterRowSpecialOrder setShowModal={setShowSpecialModal}/></div>
                    
                </div>
            </div>

            {showBronzeModal ? <MainModal w={'22%'} title={'خرید اشتراک برنزی'} buttonName={'خرید اشتراک'} setShowModal={setShowBronzeModal}><RegisterRowOrderModal/></MainModal> : null} 
            {showSilverModal ? <MainModal w={'22%'} title={'خرید اشتراک نقره ای'} buttonName={'خرید اشتراک'} setShowModal={setShowSilverModal} ><RegisterRowOrderModal/></MainModal> : null}
            {showGoldModal ? <MainModal w={'22%'} title={'خرید اشتراک طلایی'} buttonName={'خرید اشتراک'} setShowModal={setShowGoldModal} ><RegisterRowOrderModal/></MainModal> : null}
            {showDiamondModal ? <MainModal w={'22%'} title={'خرید اشتراک الماسی'} buttonName={'خرید اشتراک'} setShowModal={setShowDiamondModal} ><RegisterRowOrderModal/></MainModal> : null}
            {showSpecialModal ? <MainModal w={'22%'} title={'خرید اشتراک ویژه'} buttonName={'ثبت درخواست'} setShowModal={setShowSpecialModal} ><RegisterRowSpecialModal/></MainModal> : null}

        </div>
    )
}

export default RegisterMain;