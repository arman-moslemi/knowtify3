import { useState } from "react";
import RightSmallGray from "../../../assets/icon/User/RightSmallGray";
import LeftSmallGray from "../../../assets/icon/User/LeftSmallGray";
import {WeblogBigBox, WeblogSmallBox} from "../../../components";

const WeblogMain = (props) =>{

    const [selectedMentions, setSelectedMentions] = useState({});
    const [currentPage, setCurrentPage] = useState(1);


    const [mentionsData, setMentionsData] = useState([
        {
          imageSrc: "Telegram",
          title: "کانال اطلاع رسانی مهندس رضوی",
          socialName: "تلگرام",
          follower: "12 دنبال کننده",
          influence: "میزان نفوذ 5/10",
          date: "1403/07/05",
          time: "12:43",
          emotion: "مثبت",
          text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.",
          comment: "12",
          like: "5",
          share: "40",
        },
        {
          imageSrc: "Twitter",
          title: "آگهی‌های جدید در توییتر",
          socialName: "توییتر",
          follower: "5 دنبال کننده",
          influence: "میزان نفوذ 4/10",
          date: "1403/07/10",
          time: "14:00",
          emotion: "منفی",
          text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.",
          comment: "8",
          like: "3",
          share: "20",
        },
        {
          imageSrc: "Youtube",
          title: "ویدیوهای جدید در یوتیوب",
          socialName: "یوتیوب",
          follower: "100 دنبال کننده",
          influence: "میزان نفوذ 8/10",
          date: "1403/07/15",
          time: "16:00",
          emotion: "مثبت",
          text: "ویدیوها در یوتیوب می‌توانند به سرعت محبوب شوند...",
          comment: "25",
          like: "50",
          share: "100",
        },
        {
          imageSrc: "Telegram",
          title: "پست جدید در کانال تلگرام",
          socialName: "تلگرام",
          follower: "200 دنبال کننده",
          influence: "میزان نفوذ 7/10",
          date: "1403/07/20",
          time: "18:30",
          emotion: "خنثی",
          text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.",
          comment: "30",
          like: "15",
          share: "60",
        },
        {
          imageSrc: "Telegram",
          title: "پست جدید در کانال تلگرام",
          socialName: "تلگرام",
          follower: "200 دنبال کننده",
          influence: "میزان نفوذ 7/10",
          date: "1403/07/20",
          time: "18:30",
          emotion: "خنثی",
          text: "پست‌های جدید می‌توانند تاثیر زیادی در ارتباطات داشته باشند...",
          comment: "30",
          like: "15",
          share: "60",
        },
        {
          imageSrc: "Telegram",
          title: "پست جدید در کانال تلگرام",
          socialName: "تلگرام",
          follower: "200 دنبال کننده",
          influence: "میزان نفوذ 7/10",
          date: "1403/07/20",
          time: "18:30",
          emotion: "خنثی",
          text: "پست‌های جدید می‌توانند تاثیر زیادی در ارتباطات داشته باشند...",
          comment: "30",
          like: "15",
          share: "60",
        },
        {
          imageSrc: "Telegram",
          title: "کانال اطلاع رسانی مهندس رضوی",
          socialName: "تلگرام",
          follower: "12 دنبال کننده",
          influence: "میزان نفوذ 5/10",
          date: "1403/07/05",
          time: "12:43",
          emotion: "مثبت",
          text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ...",
          comment: "12",
          like: "5",
          share: "40",
        },
        {
          imageSrc: "Twitter",
          title: "آگهی‌های جدید در توییتر",
          socialName: "توییتر",
          follower: "5 دنبال کننده",
          influence: "میزان نفوذ 4/10",
          date: "1403/07/10",
          time: "14:00",
          emotion: "منفی",
          text: "توییت‌ها همیشه به سرعت منتشر می‌شوند و تاثیر زیادی دارند...",
          comment: "8",
          like: "3",
          share: "20",
        },
        {
          imageSrc: "Youtube",
          title: "ویدیوهای جدید در یوتیوب",
          socialName: "یوتیوب",
          follower: "100 دنبال کننده",
          influence: "میزان نفوذ 8/10",
          date: "1403/07/15",
          time: "16:00",
          emotion: "مثبت",
          text: "ویدیوها در یوتیوب می‌توانند به سرعت محبوب شوند...",
          comment: "25",
          like: "50",
          share: "100",
        },
        {
          imageSrc: "Telegram",
          title: "پست جدید در کانال تلگرام",
          socialName: "تلگرام",
          follower: "200 دنبال کننده",
          influence: "میزان نفوذ 7/10",
          date: "1403/07/20",
          time: "18:30",
          emotion: "خنثی",
          text: "پست‌های جدید می‌توانند تاثیر زیادی در ارتباطات داشته باشند...",
          comment: "30",
          like: "15",
          share: "60",
        },
        {
          imageSrc: "Telegram",
          title: "پست جدید در کانال تلگرام",
          socialName: "تلگرام",
          follower: "200 دنبال کننده",
          influence: "میزان نفوذ 7/10",
          date: "1403/07/20",
          time: "18:30",
          emotion: "خنثی",
          text: "پست‌های جدید می‌توانند تاثیر زیادی در ارتباطات داشته باشند...",
          comment: "30",
          like: "15",
          share: "60",
        },
        {
          imageSrc: "Telegram",
          title: "پست جدید در کانال تلگرام",
          socialName: "تلگرام",
          follower: "200 دنبال کننده",
          influence: "میزان نفوذ 7/10",
          date: "1403/07/20",
          time: "18:30",
          emotion: "خنثی",
          text: "پست‌های جدید می‌توانند تاثیر زیادی در ارتباطات داشته باشند...",
          comment: "30",
          like: "15",
          share: "60",
        },
      ]);
      
      const itemsPerPage = 4; // تعداد آیتم‌ها در هر صفحه
      const pagesPerGroup = 3; // تعداد صفحات برای نمایش در هر گروه (گام)
    
      // محاسبه داده‌های مربوط به صفحه فعلی
      const currentData = mentionsData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      );
    
      // محاسبه تعداد صفحات
      const totalPages = Math.ceil(mentionsData.length / itemsPerPage);
    
      // تغییر صفحه به صفحه بعدی
      const handleNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
      };
    
      // تغییر صفحه به صفحه قبلی
      const handlePreviousPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
      };
    
      // تغییر صفحه به صفحه خاص
      const handlePageClick = (pageNumber) => {
        setCurrentPage(pageNumber);
      };
      const currentGroupStart = Math.floor((currentPage - 1) / pagesPerGroup) * pagesPerGroup + 1;
      const currentGroupEnd = Math.min(currentGroupStart + pagesPerGroup - 1, totalPages);
      const handleSelectAll = (e) => {
        const isChecked = e.target.checked;
        const updatedSelections = {};
        mentionsData.forEach((mention) => {
            updatedSelections[mention.id] = isChecked;
        });
        setSelectedMentions(updatedSelections);
    };


    return(
        <div  className="pt-[74px] pb-[205px] px-[50px] xs:px-[20px]">
            <div className="pt-[18px] pb-[54px] rounded-[5px] shadow-bigbox">
                <div className="pr-[15px] flex justify-start items-center">
                    <div className="w-[23px] h-[10px] rounded-[50px] shadow-smallyellow bg-mainColor "></div>
                    <div className="w-[10px] h-[10px] rounded-full shadow-smallyellow bg-mainColor mr-[5px] ml-[10px]"></div>
                    <p className="font-IRANYekanExtra text-[30px] text-textColor">وبلاگ</p>
                </div>
                <div className="w-full pt-[22px] px-[40px] h800:px-[15px] flex flex-wrap">
                    <div className="w-[72%] xl:w-[100%] ml-[2%] xl:ml-0 mb-10 h800:hidden "><WeblogBigBox/></div>
                    <div className="w-[26%] xl:w-[49%] xl:sm:w-[100%] xl:ml-[2%] xl:sm:ml-0 mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] xl:ml-0 mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] sm:ml-0 mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] sm:ml-0 mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] xl:ml-0 mb-10"><WeblogSmallBox/></div>
                    <div className="w-[32%] xl:w-[49%] xl:sm:w-[100%] xl:ml-[2%] xl:sm:ml-0 mb-10"><WeblogSmallBox/></div>
                    <div className="w-[26%] xl:w-[49%] xl:sm:w-[100%] ml-[2%] xl:ml-0"><WeblogSmallBox/></div>
                    <div className="w-[72%] xl:w-[100%] h800:hidden"><WeblogBigBox/></div>
                </div>
                <div className="w-full flex justify-center mt-[59px]">
                    <button
                       onClick={handlePreviousPage}
                       disabled={currentPage === 1}
                       className="w-[25px] h-[25px] border-[1px] border-secondColor rounded-full ml-[7px] flex justify-center items-center">
                       <RightSmallGray/>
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
                    <button className="w-[25px] h-[25px] border-[1px] bg-secondColor border-secondColor rounded-full ml-[7px] flex justify-center items-center"><p className="text-[14px] text-white font-IRANYekanBold">2</p></button>
                    <button className="w-[25px] h-[25px] border-[1px] border-secondColor rounded-full ml-[7px] flex justify-center items-center"><p className="text-[14px] text-gray2 font-IRANYekanBold">1</p></button>
                    <button 
                        onClick={handleNextPage}
                        disabled={currentPage === totalPages} 
                        className="w-[25px] h-[25px] border-[1px] border-secondColor rounded-full flex justify-center items-center">
                        <LeftSmallGray/>
                    </button>
                </div>
            </div>
        </div>
           
    )
}

export default WeblogMain;