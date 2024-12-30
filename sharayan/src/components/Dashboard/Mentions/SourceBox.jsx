import { Telegram,Instagram,YoutubeIcon,Twitter,WebIcon } from "../../../assets/icon";

const SourceBox = () =>{

    return(
        <>
        <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="col-span-1 flex items-center">
            <div className="flex items-center space-x-2">
                <input
                    type="checkbox"
                    checked="true"
                    id="checkbox1"
                    className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="checkbox1" className="flex items-center">
                    <Telegram/>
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
                    <Instagram/>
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
                        (12)
                    </span> */}
                </label>
            </div>
            </div>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-4">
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
                    <WebIcon/>
                    {/* <span className="text-midGray mr-2 font-IRANYekanNormal text-sm">
                        (12)
                    </span> */}
                </label>
            </div>
            </div>
           
        </div>
        </>
    )
}

export default SourceBox;