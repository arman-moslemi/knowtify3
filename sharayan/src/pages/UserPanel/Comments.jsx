import { useState } from "react";
import { FaChevronLeft,FaArrowLeft,FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { BigCm, Instagram, Like, Comment } from "../../assets/icon";
import Profile from "../../assets/img/UserImg/videoPic.png";

const Comments = () => {
  const [commentsData, setCommentsData] = useState([
    {
      id: "1",
      profile:Profile,
      user: "Arshia.Bahar",
      text: "چه جالب با این کار باعث ایجاد حس دوستی بیشتر بین دو کشور شد !",
      date: "1404/05/10",
      time: "22:45",
     
    },
    {
      id: "2",
      profile:Profile,
      user: "Arshia.Bahar",
      text: "چه جالب با این کار باعث ایجاد حس دوستی بیشتر بین دو کشور شد !",
      date: "1404/05/10",
      time: "22:45",
     
    }, {
      id: "3",
      profile:Profile,
      user: "Arshia.Bahar",
      text: "چه جالب با این کار باعث ایجاد حس دوستی بیشتر بین دو کشور شد !",
      date: "1404/05/10",
      time: "22:45",
     
    },
    {
      id: "4",
      profile:Profile,
      user: "Arshia.Bahar",
      text: "چه جالب با این کار باعث ایجاد حس دوستی بیشتر بین دو کشور شد !",
      date: "1404/05/10",
      time: "22:45",
     
    },{
      id: "5",
      profile:Profile,
      user: "Arshia.Bahar",
      text: "چه جالب با این کار باعث ایجاد حس دوستی بیشتر بین دو کشور شد !",
      date: "1404/05/10",
      time: "22:45",
     
    },
    {
      id: "6",
      profile:Profile,
      user: "Arshiaaa.Bahar",
      text: "چه جالب با این کار باعث ایجاد حس دوستی بیشتر بین دو کشور شد !",
      date: "1404/05/10",
      time: "22:45",
     
    },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2; // تعداد کامنت‌ها در هر صفحه

  const currentData = commentsData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(commentsData.length / itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <div className="bg-white rounded-xl mx-auto w-[80%] mt-[50px] p-[20px] h800:w-[95%]">
        <div className="flex justify-between items-center flex-wrap">
        <div className="flex items-center">
          <BigCm />
          <span className="pageTitle">کامنت‌ها</span>
        </div>

        <Link to={"/dashboard/mentions"}className="flex items-center sm:mr-auto">
        <span  className="font-IRANYekanBold text-secondColor ml-2">
          بازگشت به لیست منشن‌ها
          </span>
         <FaChevronLeft color="#ffb921" size="20px"/>
        
        </Link>
        </div>
        <div className="flex flex-col border-dashed border border-[#e6e6e6] rounded-md  w-[100%] my-4">
            <div className="flex items-center justify-between p-4 border-dashed border-b border-[#e6e6e6] flex-wrap">
                <div className="flex items-center ">
                    <div className="bg-lightYellow w-[40px] min-w-[40px] h-[40px] rounded-full flex justify-center items-center ml-2">
                   <Instagram width="25px" height="25px" />
                      
                   
                    </div>
                    <div className="flex flex-col">
                        <span className="font-IRANYekanExtra text-sm text-secondColor mb-2">
                            irbnews_ir22
                        </span>
                        <div className="flex items-center md:flex-wrap">
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                               اینستاگرام
                            </span>
                          
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                               میزان نفوذ 5/10
                            </span>
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                              1404/05/20
                            </span>
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                                15:43
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center sm:mt-2 sm:mr-auto">
                 
                    <div className="w-[70px] h-[25px] rounded-full bg-[#0f9d26] flex items-center justify-center mr-3">
                        <span className="font-IRANYekanBold text-sm text-white">
                            مثبت
                        </span>
                    </div>
                </div>
            </div>
            <div className="p-4 md:p-3 border-dashed border-b border-[#e6e6e6]">
                <p className="font-IRANYekanMedium text-black text-justify text-sm leading-6">
                پزشکیان در پیامی درگذشت تعدادی از شهروندان آذربایجانی در سانحه سقوط هواپیما را به رئیس جمهور و مردم جمهوری آذربایجان تسلیت گفت.
                </p>
            </div>
            <div className="flex items-center justify-between p-4 md:p-2">
              <div className="flex items-center">
           
                
                 <div className="flex items-center">
                    <Like/>
                    
                    <span className="text-sm font-IRANYekanBold text-secondColor  mr-1">
                       12
                    </span>
                    
                    
                </div>
              
              <div className="flex items-center">
             
    <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>

              
            
    <div className="flex items-center">
      <Comment/>
      <span className="text-sm font-IRANYekanBold text-secondColor mr-1">21</span>

    

    
    </div>

                </div>
               
            
              </div>
             
            </div>
        
        </div>
        <span className="pageTitle">کامنت‌های این پست</span>

        {/* کامنت‌ها */}
        <div className="flex flex-col rounded-md w-[100%] my-4">
          {currentData.map((comment) => (
        <>
        <div className="flex flex-col border-dashed border border-[#e6e6e6] rounded-md  w-[100%] my-4 p-2">
        <div className="flex items-center border-dashed border-b border-[#e6e6e6] py-2">
        <img src={comment.profile} className="w-[40px] h-[40px] rounded-full" alt=""/>
       <div className="flex flex-col">
       <span className="mr-2 font-IRANYekanBold text-secondColor">
          {comment.user}
        </span>

        <div className="flex items-center mr-2">
        
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                               {comment.date}
                            </span>
                            <div className="h-[3px] w-[3px] bg-mainColor rounded-full mx-2"></div>
                            <span className="font-IRANYekanBold text-[12px] text-secondColor">
                               {comment.time}
                            </span>
        </div>
       </div>

      
        </div>
       <div className="mt-2">
       <p className="font-IRANYekanMedium text-black text-[14px]">
        {comment.text}
        </p>
       </div>
      </div>
       </>
          ))}

          {/* پیجینیشن */}
          <div className="shadow-medium-shadow py-2 px-3 rounded-md flex justify-center items-center">
            <div className="flex justify-center flex-row-reverse">
              <button onClick={handlePreviousPage} disabled={currentPage === 1} className="px-2 py-2 bg-gray-300 rounded-l-md">
                <FaArrowLeft fill={"#c1c1c1"} fontSize={12} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageClick(i + 1)}
                  className={`px-1 py-2 font-IRANYekanMedium ${currentPage === i + 1 ? "text-mainColor" : "text-[#c1c1c1]"}`}
                >
                  {i + 1}
                </button>
              ))}
              <button onClick={handleNextPage} disabled={currentPage === totalPages} className="px-2 py-2 bg-gray-300 rounded-r-md">
                <FaArrowRight fill={"#c1c1c1"} fontSize={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Comments;
