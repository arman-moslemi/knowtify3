import { useState, useEffect } from "react";
import RightSmallGray from "../../../assets/icon/User/RightSmallGray";
import LeftSmallGray from "../../../assets/icon/User/LeftSmallGray";
import { WeblogBigBox, WeblogSmallBox } from "../../../components";
import { axiosReq } from "../../../commons/axiosReq";
import { axiosReqAdmin } from "../../../commons/axiosReqAdmin";
import { apiAsset } from "../../../commons/inFormTypes";
import { useTranslation } from "react-i18next";

const WeblogMain = (props) => {

  const [selectedMentions, setSelectedMentions] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const { t, i18n } = useTranslation("articles");


  const [data, setData] = useState([]);

  const itemsPerPage = 4; // تعداد آیتم‌ها در هر صفحه
  const pagesPerGroup = 3; // تعداد صفحات برای نمایش در هر گروه (گام)
  const fetchArticles = async () => {
    try {
      const res = await axiosReqAdmin("Admins/GetWeblogPage", "get");
      if (res?.status === 200) {
        console.log('nmnmn');
        console.log(res);
        const parsedData = res.data;

        setData(parsedData);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);
  // محاسبه داده‌های مربوط به صفحه فعلی
  // const currentData = mentionsData.slice(
  //   (currentPage - 1) * itemsPerPage,
  //   currentPage * itemsPerPage
  // );

  // محاسبه تعداد صفحات
  // const totalPages = Math.ceil(mentionsData.length / itemsPerPage);

  // تغییر صفحه به صفحه بعدی
  // const handleNextPage = () => {
  //   if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  // };

  // تغییر صفحه به صفحه قبلی
  // const handlePreviousPage = () => {
  //   if (currentPage > 1) setCurrentPage(currentPage - 1);
  // };

  // تغییر صفحه به صفحه خاص
  // const handlePageClick = (pageNumber) => {
  //   setCurrentPage(pageNumber);
  // };
  // const currentGroupStart = Math.floor((currentPage - 1) / pagesPerGroup) * pagesPerGroup + 1;
  // const currentGroupEnd = Math.min(currentGroupStart + pagesPerGroup - 1, totalPages);
  // const handleSelectAll = (e) => {
  //   const isChecked = e.target.checked;
  //   const updatedSelections = {};
  //   mentionsData.forEach((mention) => {
  //     updatedSelections[mention.id] = isChecked;
  //   });
  //   setSelectedMentions(updatedSelections);
  // };


  return (
    <div className="pt-[74px] pb-[205px] px-[50px] xs:px-[20px]">
      <div className="pt-[18px] pb-[54px] rounded-[5px] shadow-bigbox">
        <div className="pr-[15px] flex justify-start items-center">
          <div className="w-[23px] h-[10px] rounded-[50px] shadow-smallyellow bg-mainColor "></div>
          <div className="w-[10px] h-[10px] rounded-full shadow-smallyellow bg-mainColor mr-[5px] ml-[10px]"></div>
          <p className="font-IRANYekanExtra text-[30px] text-textColor">{t('Weblog')}</p>
        </div>
        <div className="w-full pt-[30px] px-[40px] h800:px-[15px] grid grid-cols-6 gap-4">
          {/* <div className="w-[72%] xl:w-[100%] ml-[2%] xl:ml-0 mb-10 h800:hidden "><WeblogBigBox date={data[0].date} title={data[0].title} text /></div> */}
          {
            data?.map((item) => {
              return (

                <div className=" col-span-2 xl:col-span-3 xl:sm:col-span-6 ">
                  <WeblogSmallBox date={item.datePublished} title={item.tittle} t={t} image={apiAsset + item.mainPicture} slug={item.slug} text />
                </div>
              )
            })
          }
          {/* <div className="w-[26%] xl:w-[49%] xl:sm:w-[100%] xl:ml-[2%] xl:sm:ml-0 mb-10"><WeblogSmallBox /></div>
          <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] xl:ml-0 mb-10"><WeblogSmallBox /></div>
          <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] sm:ml-0 mb-10"><WeblogSmallBox /></div>
          <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] mb-10"><WeblogSmallBox /></div>
          <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] sm:ml-0 mb-10"><WeblogSmallBox /></div>
          <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] xl:ml-0 mb-10"><WeblogSmallBox /></div>
          <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] xl:ml-[2%] xl:sm:ml-0 mb-10"><WeblogSmallBox /></div>
          <div className="w-[26%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] xl:ml-0"><WeblogSmallBox /></div>
          <div className="w-[26%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] xl:ml-0"><WeblogSmallBox /></div> */}
          {/* <div className="w-[72%] xl:w-[100%] h800:hidden"><WeblogBigBox /></div> */}
        </div>
        <div className="w-full flex justify-center mt-[59px]">
          <button
            // onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="w-[25px] h-[25px] border-[1px] border-secondColor rounded-full ml-[7px] flex justify-center items-center">
            <RightSmallGray />
          </button>
          {/* {Array.from({ length: currentGroupEnd - currentGroupStart + 1 }, (_, i) => (
          <button
            key={i}
            onClick={() => handlePageClick(currentGroupStart + i)}
            className={`px-1 py-2 font-IRANYekanMedium ${
              currentPage === currentGroupStart + i ? " text-mainColor" : "text-[#c1c1c1]"
            }`}
          >
            {currentGroupStart + i}
          </button>
        ))} */}
          <button className="w-[25px] h-[25px] border-[1px] border-secondColor rounded-full ml-[7px] flex justify-center items-center"><p className="text-[14px] text-gray2 font-IRANYekanBold">3</p></button>
          <button className="w-[25px] h-[25px] border-[1px]  border-secondColor rounded-full ml-[7px] flex justify-center items-center"><p className="text-[14px] text-gray2 font-IRANYekanBold">2</p></button>
          <button className="w-[25px] h-[25px] border-[1px] bg-secondColor border-secondColor rounded-full ml-[7px] flex justify-center items-center"><p className="text-[14px]  text-white font-IRANYekanBold">1</p></button>
          <button
            // onClick={handleNextPage}
            // disabled={currentPage === totalPages}
            className="w-[25px] h-[25px] border-[1px] border-secondColor rounded-full flex justify-center items-center">
            <LeftSmallGray />
          </button>
        </div>
      </div>
    </div>

  )
}

export default WeblogMain;