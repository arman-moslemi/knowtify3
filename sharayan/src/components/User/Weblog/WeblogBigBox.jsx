import picture from "../../../assets/img/UserImg/picture2.png"
import ArrowLeft from "../../../assets/icon/User/ArrowLeft"
import { Outlet, Link } from "react-router-dom";
const WeblogBigBox = () => {
    return (
        <div className="w-full h-[352px] rounded-[8px] border-borderGray3 border-[2px] flex justify-between">
            <div className="w-[59%] px-[25px] py-[30px] flex flex-col justify-between">
                <div>
                    <p className="font-IRANYekanMedium text-[14px] mb-5">تاریخ پیش فرض</p>
                    <p className="font-IRANYekanExtra text-[20px] mb-5">تایتل شماره پیش فرض</p>
                    <p className="font-IRANYekanMedium text-[16px] w-[78%]">آن چیزی که میخواهد در خصوص متن ها
                        نوشته شودمی تواند در این قسمت درج شود .
                        این یک متن آزمایشی میباشد که استفاده شده
                        است .
                    </p>
                </div>
                <Link to={'/article'}><div className="w-full flex justify-end items-center">
                    <p className="font-IRANYekanMedium text-[14px] ml-4">ادامه مطلب</p>
                    <div><ArrowLeft /></div>
                </div></Link>
            </div>
            <div className="w-[40%] h-full border-r-[2px] border-borderGray3">
                <img className="w-full h-full rounded-l-[8px]" src={picture} alt="picture" />
            </div>
        </div>

    )
}

export default WeblogBigBox;