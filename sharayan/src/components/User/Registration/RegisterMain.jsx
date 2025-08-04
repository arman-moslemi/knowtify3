import React, { useState, useEffect } from "react";
import { ButtonMain } from "../../../components";
import Right from "../../../assets/icon/User/Right";
import Left from "../../../assets/icon/User/Left2";
import {RegisterRowTitles, RegisterRowOrder, RegisterRowSpecialOrder, MainModal, RegisterRowOrderModal, RegisterRowSpecialModal} from "../../../components";
import Thing10 from "../../../assets/icon/User/Thing10";

const RegisterMain = () => {

    const [showBronzeModal, setShowBronzeModal] = useState(false);
    const [showSilverModal, setShowSilverModal] = useState(false);
    const [showGoldModal, setShowGoldModal] = useState(false);
    const [showDiamondModal, setShowDiamondModal] = useState(false);
    const [showSpecialModal, setShowSpecialModal] = useState(false);
    const [personalization, setPersonalization] = useState(false);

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
            modal: setShowBronzeModal,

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
            modal: setShowSilverModal,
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
            modal: setShowGoldModal,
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
            modal: setShowDiamondModal,
        },
    ];
 
    
    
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
                    setItemsPerPage(4);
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


    return(
        <div className="relative pt-[46px] md:pt-[35px] px-[50px] md:px-[15px] pb-[300px] md:pb-[100px] bg-ThingPic3-bg bg-no-repeat bg-[left_bottom_8rem] ">
            <div className="mb-[32px] md:mb-0">
                <p className="font-IRANYekanExtra text-[20px] mb-[10px]">ثبت نام</p>
                <p className="font-IRANYekanBold text-[18px]">ابتدا با توجه به نوع نیاز خود اشتراک مورد نظر خود را انتخاب کنید و یا ویژگی های دلخواه خود را در اشتراک ویژه شخصی سازی کنید.</p>
            </div>
            <div className="flex xs:justify-between">
                <div className="w-[320px] minxl:w-[318px] minxl:md:w-[310px] minxl:md:xs:w-[340px] minxl:mt-[72px] minxl:sm:mt-[88px] minxl:sm:xs:mt-[328px] minxl:sm:xs:y408:mt-[318px] minxl:sm:xs:y408:u390:mt-[302px] minxl:sm:xs:y408:u390:q339:mt-[240px] ml-[2%]">
                    <div className="w-full flex justify-center xs:hidden mb-[80px]"><Thing10/></div>
                    <div className="w-full"><RegisterRowTitles/></div>
                </div>
                <div className="w-[74%] xs:w-[120px] mt-[78px]">
                    <div className="w-[100%] mb-10 sm:mb-14 sm:xs:mb-8 hidden minxl:flex justify-end">
                    <div className={` ${personalization? 'hidden' : 'flex'} xs:flex-col items-center`}>
                    <button onClick={()=>setPersonalization(true)} className="w-[120px] hidden sm:flex justify-center items-center text-white rounded-md font-IRANYekanBold text-[16px] h-[43px] ml-[12px] xs:ml-0 xs:mb-4 bg-gradient-to-l from-speciale to-specials">شخصی سازی</button>
                    <div className="flex">
                    <div className="w-[43px] h-[43px] ml-[6px]"><ButtonMain btFunction={handlePrev} ><div className="flex justify-center"><Right/></div></ButtonMain></div>
                    <div className="w-[43px] h-[43px]"><ButtonMain btFunction={handleNext} color={"secondColor"}><div className="flex justify-center"><Left/></div></ButtonMain></div>
                    </div>
                    </div>
                    <div className={` ${personalization? 'flex' : ' hidden '}`}>
                    <button onClick={()=>setPersonalization(false)} className="w-[120px] hidden sm:flex justify-center items-center text-white rounded-md font-IRANYekanBold text-[16px] h-[43px] ml-[12px] bg-mainColor">اشتراک ها</button>
                    </div>
                    </div>
                    <div className="flex xs:justify-end ">
                    
                    {displayedItems?.map((collection) => (
                    <>
                    {/* <div className="w-[18%] mr-[1%] ml-[2%]"><RegisterRowOrder setShowModal={setShowBronzeModal} data={collection} /></div>

                    <div className="w-[18%] ml-[2%]"><RegisterRowOrder setShowModal={setShowSilverModal} data={collection} /></div>

                    <div className="w-[18%] ml-[2%]"><RegisterRowOrder setShowModal={setShowGoldModal} data={collection} /></div> */}

                    <div className={`w-[18%] ${personalization? 'sm:hidden' : 'sm:flex'} minxl:w-[30%] minxl:z940:w-[48%] minxl:z940:sm:w-[95%] minxl:z940:sm:xs:w-[100%] sm:mr-[2%] ml-[2%]`}><RegisterRowOrder  setShowModal={collection.modal}  data={collection} /></div>

                    </>
                    ))}

                    <div className={`w-[18%] ${personalization? 'sm:flex' : 'sm:hidden'} minxl:w-[30%] minxl:z940:w-[48%] minxl:z940:sm:w-[95%] ml-[1%]`}><RegisterRowSpecialOrder setShowModal={setShowSpecialModal}/></div>
                    </div>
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