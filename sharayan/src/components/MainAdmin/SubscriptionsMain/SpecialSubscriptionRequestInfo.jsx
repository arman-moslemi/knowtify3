import { FaUsers } from "react-icons/fa";
import { useState, useEffect } from "react";
import { axiosReqAdmin } from "../../../commons/axiosReqAdmin";
import TickWhite from "../../../assets/icon/User/TickWhite";
import CloseWhite from "../../../assets/icon/User/CloseWhite";
import { ButtonMain, TableMain, RegisterRowTitles, InputWithIcon, MainModal, EditSubscriptionEnterModal } from "../../../components";
const SpecialSubscriptionRequestInfo = ({ requestID, userFullName, userPhoneNumber }) => {

    const [showEnterModal, setShowEnterModal] = useState(false);
    const [data, setData] = useState([]);
    const [sendData, setSendData] = useState({
        specialAccountRequestID: requestID || "",
        fullName: userFullName || "",
        phoneNumber: userPhoneNumber || "",
        "monthly-cost": "",
        "three-months-discount": "",
        "yearly-discount": "",
    });

    const enterModalFunction = () => {
        setShowEnterModal(false);
    }

    const getData = async () => {
        try {
            const response = await axiosReqAdmin("Admins/GetSpecialAccountDetailsAsync?requestId=" + requestID, "get");
            console.log("Response from API:");
            console.log(response);

            if (response?.status === 200 || response?.status === 204) {
                const data = response?.data || [];
                setData(data);
                // var prot = []
                // setCount(response.data?.count)
                // const rawList = response.data?.data || [];
                // setRawUserList(rawList);
                // setData(prot);
            }

        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };
    useEffect(() => {
        getData();
    }, []);

    const handleInputChange = (keyName, value) => {
        setSendData((prev) => ({ ...prev, [keyName]: value }));
    };

    // ✅ New function to send data
    const handleSubmit = async () => {
        try {
            const response = await axiosReqAdmin(
                "Admins/ValuationAccount",
                "post",
                sendData
            );

            if (response?.status === 200 || response?.status === 201) {
                console.log("Data sent successfully:", response.data);
                alert("اطلاعات با موفقیت ارسال شد ✅");
            } else {
                console.warn("Unexpected response:", response);
                alert("خطا در ارسال اطلاعات ❌");
            }
        } catch (error) {
            console.error("Error sending data:", error);
            alert("مشکلی در ارسال اطلاعات وجود دارد ❌");
        }
    };


    return (
        <div className="px-5 xs:px-2">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                        <FaUsers fill="#395953" size={'24'} />
                        <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">اطلاعات درخواست اشتراک ویژه</p>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction={handleSubmit} ><p className="text-[15px] font-IRANYekanExtra">ارسال</p></ButtonMain>
                    </div>


                </div>
                <div className="pt-[40px] b1115:flex-col px-[45px] sm:px-[5px] pb-[60px] flex ">
                    <div className="flex ">
                        <div className="mt-[105px] w-[330px] ml-[35px] sm:ml-2"><RegisterRowTitles /></div>
                        <div>
                            <div className="w-[190px] xs:w-[150px] xs:y408:w-[135px] h-[1060px] rounded-[10px] bg-white shadow-row flex flex-col items-center">
                                <div className={` w-[154px] relative h-[89px] rounded-[10px] flex justify-center items-center -mt-[18px] bg-gradient-to-l from-speciale to-specials`}>
                                    <p className="text-[30px] font-IRANYekanExtra text-white">ویژه</p>
                                    <div className=" w-4 h-4 bg-transparent right-0 -mb-[40.5px] shadow-4xl  absolute rounded-br-[12px]"></div>
                                    <div className=" w-4 h-4 bg-transparent left-0 -mb-[40.5px] shadow-4xl2  absolute rounded-bl-[12px]"></div>
                                    <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 right-0 -skew-y-12 "></div>
                                    <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 left-0 skew-y-12 "></div>
                                </div>
                                <div className="w-full">
                                    <div className="h-[70px] w-full mt-[20px] flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        <p className="font-IRANYekanBold text-[23px]">{data.topics_number}</p>
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        <p className="font-IRANYekanBold text-[23px]">{data.key_words_number}</p>
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        <p className="font-IRANYekanBold text-[23px]">{data.mentions_number}</p>
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        <p className="font-IRANYekanBold text-[23px]">{data.reports_number}</p>
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        <p className="font-IRANYekanBold text-[22px]">هر {data.mentions_update_time} ساعت</p>
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        <p className="font-IRANYekanBold text-[23px]">{data.chat_bot_answers}</p>
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.chart_analysis === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.ai_driven_features === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.platform_filtering === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.date_filtering === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.sentiment_filtering === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.sentiment_analysis === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.hashtag_cloud === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.words_cloud === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[70px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.competitors_comparison === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.similar_mentions === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.intelligent_polling === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                                        {data.author_analysis === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                    <div className="h-[53px] w-full mb-5 flex justify-center items-center ">
                                        {data.report_customization === true ?
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                <TickWhite />
                                                {/* <CloseWhite/> */}
                                            </div>
                                            :
                                            <div className={` h-[28px] w-[28px] rounded-[5px] flex justify-center items-center bg-gradient-to-l from-speciale to-specials `}>
                                                {/* <TickWhite/> */}
                                                <CloseWhite />
                                            </div>
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mr-[70px] b1115:mr-0 b1115:mt-[40px] mt-[95px]">
                        {[
                            { label: "هزینه خرید اشتراک یک ماهه", key: "monthly-cost" },
                            { label: "درصد تخفیف اشتراک سه ماهه", key: "three-months-discount" },
                            { label: "درصد تخفیف اشتراک سالانه", key: "yearly-discount" },
                            { label: "لینک پرداخت", key: "" },
                        ].map((item) => (
                            <div key={item.key} className="flex items-center mb-[32px]">
                                <p className="font-IRANYekanExtra text-[17px] w-[226px] ml-2">
                                    {item.label}
                                </p>
                                <div className="w-[280px]">
                                    <InputWithIcon
                                        value={data[item.key]}
                                        placeholder={"اینجا بنویسید"}
                                        onChange={(e) =>
                                            handleInputChange(item.key, e.target.value)
                                        }
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
            {showEnterModal ? <MainModal title={'تعداد موضوعات'} buttonName={'ذخیره'} setShowModal={setShowEnterModal} modalFunction={enterModalFunction} ><EditSubscriptionEnterModal /></MainModal> : null}
        </div>
    )
}

export default SpecialSubscriptionRequestInfo;