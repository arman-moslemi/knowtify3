import React, { useState } from "react";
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
    
    const buySubscriptionBronze = () => {
        setShowBronzeModal(false);
    }
    const buySubscriptionSilver = () => {
        setShowSilverModal(false);
    }
    const buySubscriptionGold = () => {
        setShowGoldModal(false);
    }
    const buySubscriptionDiamond = () => {
        setShowDiamondModal(false);
    }
    const buySubscriptionSpecial = () => {
        setShowSpecialModal(false);
    }


    return(
        <div className="relative pt-[46px] px-[50px] pb-[300px] bg-ThingPic3-bg bg-no-repeat bg-[left_bottom_8rem] ">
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

                    <div className="w-[18%] mr-[1%] ml-[2%]"><RegisterRowOrder setShowModal={setShowBronzeModal} data={collection[0]} /></div>

                    <div className="w-[18%] ml-[2%]"><RegisterRowOrder setShowModal={setShowSilverModal} data={collection[1]} /></div>

                    <div className="w-[18%] ml-[2%]"><RegisterRowOrder setShowModal={setShowGoldModal} data={collection[2]} /></div>

                    <div className="w-[18%] ml-[2%]"><RegisterRowOrder setShowModal={setShowDiamondModal}  data={collection[3]} /></div>

                    <div className="w-[18%] ml-[1%]"><RegisterRowSpecialOrder setShowModal={setShowSpecialModal}/></div>
                    
                </div>
            </div>

            {showBronzeModal ? <MainModal w={'22%'} title={'خرید اشتراک برنزی'} buttonName={'خرید اشتراک'} setShowModal={setShowBronzeModal} modalFunction={buySubscriptionBronze}><RegisterRowOrderModal/></MainModal> : null} 
            {showSilverModal ? <MainModal w={'22%'} title={'خرید اشتراک نقره ای'} buttonName={'خرید اشتراک'} setShowModal={setShowSilverModal} modalFunction={buySubscriptionSilver} ><RegisterRowOrderModal/></MainModal> : null}
            {showGoldModal ? <MainModal w={'22%'} title={'خرید اشتراک طلایی'} buttonName={'خرید اشتراک'} setShowModal={setShowGoldModal} modalFunction={buySubscriptionGold} ><RegisterRowOrderModal/></MainModal> : null}
            {showDiamondModal ? <MainModal w={'22%'} title={'خرید اشتراک الماسی'} buttonName={'خرید اشتراک'} setShowModal={setShowDiamondModal} modalFunction={buySubscriptionDiamond} ><RegisterRowOrderModal/></MainModal> : null}
            {showSpecialModal ? <MainModal w={'22%'} title={'خرید اشتراک ویژه'} buttonName={'ثبت درخواست'} setShowModal={setShowSpecialModal} modalFunction={buySubscriptionSpecial} ><RegisterRowSpecialModal/></MainModal> : null}

        </div>
    )
}

export default RegisterMain;