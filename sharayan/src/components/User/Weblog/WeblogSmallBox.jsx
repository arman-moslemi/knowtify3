/* eslint-disable jsx-a11y/img-redundant-alt */
import picture from "../../../assets/img/UserImg/picture2.png"
import ArrowLeft from "../../../assets/icon/User/ArrowLeft"
import { Outlet, Link } from "react-router-dom";

const WeblogSmallBox = (props) => {

    return (
        <div className="h-[380px] w-full rounded-[8px] border-[2px] border-borderGray3">
            <div className="h-[53%] w-full border-b-[2px] border-borderGray3">
                <img className="h-full w-full rounded-t-[8px]" src={props.image != "" ? props.image : picture} alt="picture" />
            </div>
            <div className="h-[46%] flex flex-col justify-between py-[20px] px-[15px]">
                <div>
                    <p className={`font-semibold text-[14px] mb-5${props.isFA ? "mr-2 font-IRANYekanMedium" : "ml-2 font-EnglishFont"}`} > {props.date.split("T")[0]}</p>
                    <p className="font-IRANYekanExtra text-[16px] mb-5">{props.title}</p>
                </div>
                <Link to={'/Article/' + props.slug}><div className="flex justify-end items-center">
                    <p className="font-IRANYekanMedium text-[14px] ml-4">{props.t("continue")}</p>
                    <ArrowLeft />
                </div></Link>
            </div>
        </div >

    )
}

export default WeblogSmallBox;