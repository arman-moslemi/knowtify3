import Pic1 from "../../../assets/icon/User/MainCenterPic1";
import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { axiosReqAdmin } from "../../../commons/axiosReqAdmin";
import parse from 'html-react-parser';

const Article = () => {
    const location = useLocation();

    const { id } = location.state || {};
    const [data, setData] = useState();

    const fetchArticles = async () => {
        try {
            if (location?.pathname) {
                const res = await axiosReqAdmin("Admins/GetWeblogbySlug?slug=" + location.pathname.split("/")[2], "get");
                if (res?.status === 200) {
                    console.log('nmnmn');
                    console.log(res);
                    const parsedData = res.data;

                    setData(parsedData);
                } else {
                    console.warn("Unexpected API structure:", res);
                }
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };

    useEffect(() => {
        fetchArticles();
    }, []);
    return (
        <div className="pt-[74px] md:pt-[37px] pb-[205px] md:pb-[75px] px-[50px] md:px-[25px]">
            <div className="pt-[18px] pb-[54px] rounded-[5px] shadow-bigbox">
                <div className="pr-[15px] flex justify-start items-center">
                    <div className="w-[23px] h-[10px] rounded-[50px] shadow-smallyellow bg-mainColor "></div>
                    <div className="w-[10px] h-[10px] rounded-full shadow-smallyellow bg-mainColor mr-[5px] ml-[10px]"></div>
                    <p className="font-IRANYekanExtra text-[30px] md:text-[23px] text-textColor">{data?.tittle}</p>
                </div>
                <div className="w-full px-[65px] md:px-[25px]">
                    <p className="font-bold text-[20px] md:text-[17px] mt-1">{data?.datePublished}</p>
                    {/* <p className="font-IRANYekanBold text-[16px] md:text-[14px] leading-10 mb-[26px] mt-[36px] text-justify "> */}
                    {data ?
                        parse(data?.text)
                        : ""}
                    {/* </p> */}

                </div>

            </div>
        </div>
    )
}

export default Article;