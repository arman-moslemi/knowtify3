import { MentionsIcon } from "../../../assets/icon";
import { FaCaretDown ,FaArrowRight,FaArrowLeft} from "react-icons/fa";
import { useState } from "react";
import MentionCard from "./MentionCard";


const AllMentions = ({ props }) => {
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false); // وضعیت باز و بسته شدن دراپ‌داون مرتب‌سازی
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false); // وضعیت باز و بسته شدن دراپ‌داون وضعیت خواندن
  const [selectedSortOption, setSelectedSortOption] = useState("جدیدترین"); // مقدار پیش‌فرض مرتب‌سازی
  const [selectedStatusOption, setSelectedStatusOption] = useState("همه"); // مقدار پیش‌فرض وضعیت خواندن
  const [selectedMentions, setSelectedMentions] = useState({});
  const toggleSortDropdown = () => {
    setIsSortDropdownOpen((prev) => !prev); // تغییر وضعیت دراپ‌داون مرتب‌سازی
  };

  const toggleStatusDropdown = () => {
    setIsStatusDropdownOpen((prev) => !prev); // تغییر وضعیت دراپ‌داون وضعیت خواندن
  };

  const handleSelectSortOption = (option) => {
    setSelectedSortOption(option); // ذخیره مقدار انتخاب‌شده مرتب‌سازی
    setIsSortDropdownOpen(false); // بستن دراپ‌داون پس از انتخاب
  };

  const handleSelectStatusOption = (option) => {
    setSelectedStatusOption(option); // ذخیره مقدار انتخاب‌شده وضعیت خواندن
    setIsStatusDropdownOpen(false); // بستن دراپ‌داون پس از انتخاب
  };
  const handleDelete = (mentionId) => {
    // فیلتر کردن منشن‌های باقی‌مانده
    setMentionsData((prevData) => prevData.filter((mention, index) => index !== mentionId));
  };
  const sortOptions = [
    "جدیدترین",
    "قدیمی‌ترین",
    "محبوب‌ترین",

  ]; // مقادیر مرتب‌سازی

  const statusOptions = [
    "خوانده شده",
    "خوانده نشده",
    "همه",
  ]; // مقادیر وضعیت خواندن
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
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4; // تعداد آیتم‌ها در هر صفحه
  const pagesPerGroup = 10; // تعداد صفحات برای نمایش در هر گروه (گام)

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

// تغییر وضعیت یک چک‌باکس خاص
const handleSelectSingle = (id, isChecked) => {
    setSelectedMentions((prev) => ({
        ...prev,
        [id]: isChecked,
    }));
};

// بررسی آیا همه انتخاب شده‌اند
const areAllSelected =
mentionsData.length > 0 &&
mentionsData.every((mention) => selectedMentions[mention.id]);

  return (
    <>
      <div className="flex items-center justify-between">
        {/* بخش عنوان */}
        <div className="flex items-center">
          <MentionsIcon width="25px" height="25px" fill="#2e3f59" />
          <span className="pageTitle">منشن‌ها</span>
          <span className="font-IRANYekanExtra text-secondColor ml-2">/</span>
          <span className="font-IRANYekanExtra text-mainColor text-[15px]">
            دیجی‌کالا
          </span>
        </div>

        {/* بخش مرتب‌سازی و وضعیت */}
        <div className="flex items-center gap-1">
          {/* باکس مرتب‌سازی */}
          <div className="flex items-center relative">
            <span className="font-IRANYekanExtra text-secondColor ml-2">
              مرتب سازی:
            </span>
         <div className="relative">
         <div
              className="border border-midGray rounded-[5px] w-[120px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
              onClick={toggleSortDropdown}
            >
              <span className="text-midGray">{selectedSortOption}</span>
              <FaCaretDown fill="#c1c1c1" />
            </div>

            {/* دراپ‌داون مرتب‌سازی */}
            {isSortDropdownOpen && (
              <div className="absolute right-0 mt-1 w-[120px] bg-white rounded-md shadow-dropbox-shadow z-10">
                <ul>
                  {sortOptions.map((option, index) => (
                    <li
                      key={index}
                      onClick={() => handleSelectSortOption(option)}
                      className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
         </div>

          {/* باکس وضعیت خواندن */}
          <div className="flex items-center relative">
           
            <div className="relative">
            <div
              className="border border-midGray rounded-[5px] w-[120px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
              onClick={toggleStatusDropdown}
            >
              <span className="text-midGray">{selectedStatusOption}</span>
              <FaCaretDown fill="#c1c1c1" />
            </div>

            {/* دراپ‌داون وضعیت خواندن */}
            {isStatusDropdownOpen && (
              <div className="absolute right-0 mt-1 w-[120px] bg-white rounded-md shadow-dropbox-shadow z-10">
                <ul>
                  {statusOptions.map((option, index) => (
                    <li
                      key={index}
                      onClick={() => handleSelectStatusOption(option)}
                      className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    
    
 {currentData.map((mention, index) => (
        <MentionCard
          key={index}
          imageSrc={mention.imageSrc}
          title={mention.title}
          socialName={mention.socialName}
          follower={mention.follower}
          influence={mention.influence}
          date={mention.date}
          time={mention.time}
          emotion={mention.emotion}
          text={mention.text}
          comment={mention.comment}
          like={mention.like}
          share={mention.share}
          onDelete={() => handleDelete(index)}
          isSelected={!!selectedMentions[mention.id]}
          onSelect={(isChecked) =>
              handleSelectSingle(mention.id, isChecked)
          }
        />
      ))}
      <div className="shadow-medium-shadow py-2 px-3 rounded-md flex justify-between items-center">
        <div className="flex item-center">
        <span className="text-secondColor mr-1 font-IRANYekanBold text-sm">
                       تعداد نمایش در هر صفحه : 
                    </span>
                    <div
            className="border border-midGray rounded-[5px] w-[40px] h-[25px] font-IRANYekanMedium text-midGray px-[5px] flex items-center justify-between cursor-pointer mr-2"
            
          >
            <span className="text-midGray text-[10px]">5</span>
            <FaCaretDown fill="#c1c1c1" fontSize={10} />
          </div>
        </div>
        <div className="flex justify-center flex-row-reverse">
        <button
          onClick={handlePreviousPage}
          disabled={currentPage === 1}
          className="px-2 py-2 bg-gray-300 rounded-l-md"
        >
          <FaArrowLeft fill={"#c1c1c1"} fontSize={12}/>
        </button>
        {Array.from({ length: currentGroupEnd - currentGroupStart + 1 }, (_, i) => (
          <button
            key={i}
            onClick={() => handlePageClick(currentGroupStart + i)}
            className={`px-1 py-2 font-IRANYekanMedium ${
              currentPage === currentGroupStart + i ? " text-mainColor" : "text-[#c1c1c1]"
            }`}
          >
            {currentGroupStart + i}
          </button>
        ))}
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="px-2 py-2 bg-gray-300 rounded-r-md"
        >
          <FaArrowRight fill={"#c1c1c1"} fontSize={12}/>
        </button>
      </div>
        <div className="flex items-center mr-4">
                <input
                checked={areAllSelected}
                onChange={handleSelectAll}
                    type="checkbox"
                    id="checkbox1"
                    className=" h-4 w-4 text-[#c1c1c1] border-midGray rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="checkbox1" className="flex items-center">
                    
                    <span className="text-secondColor mr-1 font-IRANYekanBold text-sm">
                       انتخاب همه
                    </span>
                </label>
            </div>
           
      </div>
    </>
  );
};

export default AllMentions;
