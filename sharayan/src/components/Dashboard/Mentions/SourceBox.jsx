import { Telegram,Instagram,YoutubeIcon,Twitter,WebIcon } from "../../../assets/icon";
import telegramPng from "../../../assets/icon/dashboard/social/telegram.png";
import instagramPng from "../../../assets/icon/dashboard/social/instagram.png";
import webPng from "../../../assets/icon/dashboard/social/web.png";

const SourceBox = () =>{

    return(
        <>
        <div className="b1115:flex b1115:justify-start b1115:items-center b1115:mr-4 b1115:ml-8 md:flex-wrap">
        <div className="grid grid-cols-3 gap-3 mb-6 b1115:mb-1 b1115:ml-3 xs:flex xs:flex-wrap">
            <div className="col-span-1 flex items-center">
            <div className="flex items-center space-x-2">
                <input
                    type="checkbox"
                    checked="true"
                    id="checkbox1"
                    className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="checkbox1" className="flex items-center">
                    
                    <img className="w-8 h-8" src={telegramPng} alt="" />
                    {/* <span className="text-midGray mr-2 font-IRANYekanNormal text-sm">
                        (12)
                    </span> */}
                </label>
            </div>
            </div>
            <div className="col-span-1 flex items-center">
            <div className="flex items-center space-x-2">
                <input
                    type="checkbox"
                     checked="true"
                    id="checkbox1"
                    className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="checkbox1" className="flex items-center">
                <img className="w-8 h-8" src={instagramPng} alt="" />
                    {/* <span className="text-midGray mr-2 font-IRANYekanNormal text-sm">
                        (12)
                    </span> */}
                </label>
            </div>
            </div>
            <div className="col-span-1 flex items-center">
            <div className="flex items-center space-x-2">
                <input
                    type="checkbox"
                    id="checkbox1"
                     checked="true"
                    className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="checkbox1" className="flex items-center">
                    <YoutubeIcon/>
                    {/* <span className="text-midGray mr-2 font-IRANYekanNormal text-sm">
                        
                    </span>(12)*/}
                </label>
            </div>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4 b1115:mt-0 b1115:mb-1">
            <div className="col-span-1 flex items-center">
            <div className="flex items-center space-x-2">
                <input
                    type="checkbox"
                    id="checkbox1"
                     checked="true"
                    className="ml-2 h-5 w-5 text-black border-[#c1c1c1] rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="checkbox1" className="flex items-center">
                    <Twitter/>
                    {/* <span className="text-midGray mr-2 font-IRANYekanNormal text-sm">
                        (12)
                    </span> */}
                </label>
            </div>
            </div>
            <div className="col-span-1 flex items-center">
            <div className="flex items-center space-x-2">
                <input
                    type="checkbox"
                    id="checkbox1"
                     checked="true"
                    className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="checkbox1" className="flex items-center">
                <img className="w-8 h-8" src={webPng} alt="" />
                    {/* <span className="text-midGray mr-2 font-IRANYekanNormal text-sm">
                        (12)
                    </span> */}
                </label>
            </div>
            </div>
           
        </div>
        </div>
        </>
    )
}

export default SourceBox;