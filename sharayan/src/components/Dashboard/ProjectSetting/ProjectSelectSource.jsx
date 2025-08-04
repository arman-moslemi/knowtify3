import {
    SourceIcon,
    Telegram,
    YoutubeIcon,
    Twitter,
    WebIcon,
    Instagram
} from "../../../assets/icon";
import telegramPng from "../../../assets/icon/dashboard/social/telegram.png";
import instagramPng from "../../../assets/icon/dashboard/social/instagram.png";
import webPng from "../../../assets/icon/dashboard/social/web.png";
import {ButtonMain, MainModal} from "../../../components";
import { useState } from "react";
const ProjectSelectSource = () => {
const [showModal,setShowModal] = useState(false);
const openModal = () => {

    setShowModal(true);
}
    return ( <> <div className="bg-white rounded-xl mt-[20px]">
        <div
            className="flex items-center justify-between p-[20px] border-b border-dashed border-filterGray">

            <div className="flex items-center ">
                <SourceIcon fill="#2e3f59"/>
                <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                    انتخاب منبع

                </span>

            </div>
            <div className="w-[85px] h-[40px]">
                    <ButtonMain btFunction={openModal}>
                        <p className="text-[16px]">
                            ذخیره
                        </p>
                    </ButtonMain>
                </div>
        </div>
        <div className="p-[20px]">
            <div className="grid grid-cols-4 sm:grid-cols-2 gap-2">
                <div className="col-span-1 mt-1">
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="checkbox1"
                            className="ml-2 h-5 w-5 text-black border-[#c1c1c1] rounded focus:ring-2 focus:ring-blue-500"/>
                        <label htmlFor="checkbox1" className="flex items-center">
                            <img className="w-6 h-6" src={telegramPng} alt="" />
                            <span className="text-black mr-2 font-IRANYekanMedium text-sm">
                                تلگرام
                            </span>
                        </label>
                    </div>
                </div>
                <div className="col-span-1 mt-1">
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="checkbox1"
                            className="ml-2 h-5 w-5 text-black border-[#c1c1c1] rounded focus:ring-2 focus:ring-blue-500"/>
                        <label htmlFor="checkbox1" className="flex items-center">
                        <img className="w-6 h-6" src={instagramPng} alt="" />
                            <span className="text-black mr-2 font-IRANYekanMedium text-sm">
                                اینستاگرام
                            </span>
                        </label>
                    </div>
                </div>
                <div className="col-span-1 mt-1">
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="checkbox1"
                            className="ml-2 h-5 w-5 text-black border-[#c1c1c1] rounded focus:ring-2 focus:ring-blue-500"/>
                        <label htmlFor="checkbox1" className="flex items-center">
                            <YoutubeIcon width="25px" height="25px"/>
                            <span className="text-black mr-2 font-IRANYekanMedium text-sm">
                               یوتیوب
                            </span>
                        </label>
                    </div>
                </div>
                <div className="col-span-1  mt-1">
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="checkbox1"
                            className="ml-2 h-5 w-5 text-black border-[#c1c1c1] rounded focus:ring-2 focus:ring-blue-500"/>
                        <label htmlFor="checkbox1" className="flex items-center">
                            <Twitter width="25px" height="25px"/>
                            <span className="text-black mr-2 font-IRANYekanMedium text-sm">
                               ایکس(توئیتر)
                            </span>
                        </label>
                    </div>
                </div>
                <div className="col-span-2 mt-1">
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="checkbox1"
                            className="ml-2 h-5 w-5 text-black border-[#c1c1c1] rounded focus:ring-2 focus:ring-blue-500"/>
                        <label htmlFor="checkbox1" className="flex items-center">
                        <img className="w-6 h-6" src={webPng} alt="" />
                            <span className="text-black mr-2 font-IRANYekanMedium text-sm">
                                وب سایت‌های خبری
                            </span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {
        showModal && (
            <MainModal
                w={"22%"}
                title={""}
                setShowModal={setShowModal}
                buttonName={null}>
                <div className="text-center">
                    <p className="text-center text-black font-IRANYekanMedium my-4">
                       منبع انتخاب شده با موفقیت ذخیره گردید !
                    </p>

                    <div className="flex justify-center space-x-4">
                        <button
                            onClick={() => setShowModal(false)}
                            className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                            ادامه
                        </button>

                    </div>
                </div>
            </MainModal>
        )
    }
     </>
    )
}

export default ProjectSelectSource;