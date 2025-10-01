import { MentionsIcon } from "../../../assets/icon";
import { FaCaretDown, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { useState } from "react";
import MentionCard from "./MentionCard";
import { Link } from "react-router-dom";
import Cookies from 'universal-cookie';
import Chatbot from "../../../assets/img/robot.gif"
import { useTranslation } from "react-i18next";
import jalaali from "jalaali-js";
import { defaultLanguage } from "../../../commons/inFormTypes";

const AllMentions = ({ data, recheck, setRecheck, likerecheck, setLikeRecheck, setFilters, filters, currentPage, setCurrentPage, tagss }) => {
  const { t, i18n } = useTranslation("mention");
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false); // وضعیت باز و بسته شدن دراپ‌داون مرتب‌سازی
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false); // وضعیت باز و بسته شدن دراپ‌داون وضعیت خواندن
  const [selectedSortOption, setSelectedSortOption] = useState(() => "newest"); // مقدار پیش‌فرض مرتب‌سازی
  const [selectedStatusOption, setSelectedStatusOption] = useState(() => "all"); // مقدار پیش‌فرض وضعیت خواندن
  const [selectedMentions, setSelectedMentions] = useState({});
  const toggleSortDropdown = () => {
    setIsSortDropdownOpen((prev) => !prev); // تغییر وضعیت دراپ‌داون مرتب‌سازی
  };

  const toggleStatusDropdown = () => {
    setIsStatusDropdownOpen((prev) => !prev); // تغییر وضعیت دراپ‌داون وضعیت خواندن
  };

  const handleSelectSortOption = (key) => {
    setSelectedSortOption(key);
    setFilters((prev) => ({
      ...prev,
      sort: key === "newest" ? "published_at" : "score",
    }));
    setIsSortDropdownOpen(false);
  };
  const toJalali = (gDateStr) => {
    if (!gDateStr) return "";
    const [gy, gm, gd] = gDateStr.split("-").map(Number); // "2025-08-18"
    const { jy, jm, jd } = jalaali.toJalaali(gy, gm, gd);
    return `${jy}/${String(jm).padStart(2, "0")}/${String(jd).padStart(2, "0")}`;
  };
  const handleSelectStatusOption = (key) => {
    setSelectedStatusOption(key);

    let favourite = null;
    if (key === "liked") favourite = true;
    else if (key === "unliked") favourite = false;

    setFilters((prev) => ({ ...prev, favourite }));
    setIsStatusDropdownOpen(false);
  };
  const handleDelete = (mentionId) => {
    // فیلتر کردن منشن‌های باقی‌مانده
    setMentionsData((prevData) => prevData.filter((mention, index) => index !== mentionId));
  };
  const sortOptions = [
    { key: "newest", label: t("sort.options.newest") },
    { key: "influence", label: t("sort.options.influence") },
  ];

  const statusOptions = [
    { key: "liked", label: t("status.options.liked") },
    { key: "unliked", label: t("status.options.unliked") },
    { key: "all", label: t("status.options.all") },
  ]; // مقادیر وضعیت خواندن
  const [mentionsData, setMentionsData] = useState([
    {
      id: "1",
      imageSrc: "Instagram",
      title: "iribnews_ir2",
      socialName: "اینستاگرام",
      // follower: "70.4 دنبال کننده",
      influence: "میزان نفوذ 5/10",
      date: "1403/10/05",
      time: "15:43",
      emotion: "خنثی",
      text: "پزشکیان در پیامی درگذشت تعدادی از شهروندان آذربایجانی در سانحه سقوط هواپیما را به رئیس جمهور و مردم جمهوری آذربایجان تسلیت گفت.",
      comment: "12",
      like: "105",
      share: "40",
      commentLink: `/dashboard/comments/1`,

    },
    {
      imageSrc: "WebIcon",
      title: "رئیس جمهور در اجلاس نماز: صراط مستقیم به معنای وحدت است",
      socialName: "خبرگزاری مهر",
      // follower: "5 دنبال کننده",
      influence: "میزان نفوذ 4/10",
      date: "1403/10/05",
      time: "15:00",
      emotion: "خنثی",
      text: "به گزارش خبرگزاری مهر، مسعود پزشکیان رئیس جمهور در ادامه سفر خود به استان خراسان شمالی در آئین اختتامیه سی و یکمین اجلاس سراسری نماز در مجتمع آفتاب بجنورد اظهار کرد: وقتی بسم الله الرحمن الرحیم می‌گوئیم نباید تمام وجودمان پر نفرت باشد و تفرقه یک عذاب عظیم است.",
      comment: "0",
      like: "0",
      // share: "20",
      commentLink: `/dashboard/comments/2`,
    },
    {
      imageSrc: "WebIcon",
      title: "دلار ۸۰ هزار تومانی؛ سیاست‌های ناکارآمد تیم اقتصادی پزشکیان با معیشت مردم چه می‌کند؟",
      socialName: "خبرگزاری کیهان",
      // follower: "100 دنبال کننده",
      influence: "میزان نفوذ 4/10",
      date: "1403/10/05",
      time: "16:00",
      emotion: "منفی",
      text: "نمایندگان مجلس شورای اسلامی در یک نشست غیرعلنی روز گذشته با تیم اقتصادی دولت بر ضرورت مدیریت بازار ارز و افزایش ورود ارز به کشور برای حمایت از تولیدکنندگان و صادرکنندگان تأکید کردند؛ دولت اما سیاست‌های ارزی را با هدف جبران کسری بودجه و به اسم اصلاحات پیش می‌برد!. اقدامات ارزی دولت بخشی از کسری بودجه دولت را پوشش می‌دهد اما پرسش اساسی اینست که آیا تأثیرات افزایش قیمت ارز بر معاش و سفره‌های مردم با افزایش قیمت انواع کالاها و خدمات برای دولت اهمیت دارد؟",
      comment: "2",
      like: "0",
      // share: "100",
      commentLink: `/dashboard/comments/3`,
    },
    {
      imageSrc: "Twitter",
      title: "سرزمین اقوام میزبان دومین سفر استانی رئیس دولت چهاردهم",
      socialName: "ایکس",
      // follower: "17.3 دنبال کننده",
      influence: "میزان نفوذ 3/10",
      date: "1403/10/05",
      time: "15:12",
      emotion: "مثبت",
      text: "رئیس جمهور وارد خراسان شمالی شد. دکتر پزشکیان برای سفری دو روزه و در دومین مقصد از سفر های استانی دولت وفاق ملی وارد فرودگاه شهدای بجنورد شد. #برای_ایران",
      comment: "30",
      like: "15",
      // share: "60",
      commentLink: `/dashboard/comments/4`,
    },
    {
      imageSrc: "Instagram",
      title: "ممنونیم آقای رئیس جمهور!",
      socialName: "اینستاگرام",
      // follower: "200 دنبال کننده",
      influence: "میزان نفوذ 7/10",
      date: "1403/07/04",
      time: "16:30",
      emotion: "مثبت",
      text: "برای بازگشت دانشجویان به دانشگاه ها،بازگشت معلمان رد گزینش شده، شروع رفع فیلترینگ، عدم اجرای طرح نور، بازگشت اساتید اخراجی، حضور بانوان ، اقلیت ها و اقوام در کابینه و انتخاب استان داران برای ایران و ... برای ایران  #پزشکیان",
      comment: "23",
      like: "375",
      // share: "60",
      commentLink: `/dashboard/comments/5`,
    },
    {
      imageSrc: "Twitter",
      title: "در نامه #جبهه_پایداری به دکتر #پزشکیان، ریاست مخترم جمهوری اسلامی ایران مطرح شد",
      socialName: "ایکس",
      // follower: "200 دنبال کننده",
      influence: "میزان نفوذ 2.5/10",
      date: "1403/10/05",
      time: "16:30",
      emotion: "خنثی",
      text: "تنها راه پیروزی بر دشمن #مقاومت و ایستادگی است. هزینه های سازش نسبت له هزینه های مقاومت به مراتب بالاتر است.",
      comment: "0",
      like: "5",
      commentLink: `/dashboard/comments/6`,

    },
    {
      imageSrc: "WebIcon",
      title: "نگرانی یک اقتصاددان از رکوردشکنی دوباره نرخ ارز",
      socialName: "ملیون ایران",
      // follower: "12 دنبال کننده",
      influence: "میزان نفوذ 3.4/10",
      date: "1403/10/05",
      time: "17:05",
      emotion: "منفی",
      text: "یکی از حامیان مسعود پزشکیان در دوره انتخابات معتقد است تیم اقتصادی منفعل است چون اختیارات و ابزارهای کافی برای انجام اصلاحات را ندارد.به گزارش خبرآنلاین، دولت سیزدهم در سال سوم خود در حالی به پایان راهش رسید که تمام شاخص‌های مهم اقتصادی مانند نرخ تورم، کسری بودجه یا ارزش پول ملی در وضعیت نابسامانی قرار داشتند. در آن دوران اقداماتی انجام شد که تورم برای سه سال پی در پی در کانال ۴۰ تا ۵۰ درصدی قرار گرفته بود. نرخی که پیش از آن، با وجود بیماری مزمن تورمی در ایران، کمتر تجربه شده بود.",
      comment: "2",
      like: "0",
      // share: "40",
      commentLink: `/dashboard/comments/7`,
    },
    {
      imageSrc: "Telegram",
      title: "بودجه پیشنهادی دولت برای نهادهای فرهنگی مذهبی",
      socialName: "تلگرام",
      // follower: "5 دنبال کننده",
      influence: "میزان نفوذ 6/10",
      date: "1403/10/04",
      time: "13:00",
      emotion: "منفی",
      text: "آقای دکتر پزشکیان قبل از اینکه بفرمایید هزینه ی تولید بنزین بدون هزینه ی استخراج نفتش لیتری 8 هزار تومن است نگاهی هم به لیست می انداختید که هزینه ی تولیدی نهادهای مذهبی سیخی چند !",
      comment: "0",
      like: "698",
      // share: "20",
      commentLink: `/dashboard/comments/8`,
    },

  ]);
  const itemsPerPage = 10; // تعداد آیتم‌ها در هر صفحه
  const pagesPerGroup = 10; // تعداد صفحات برای نمایش در هر گروه (گام)

  // محاسبه داده‌های مربوط به صفحه فعلی
  const currentData = data?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // محاسبه تعداد صفحات
  const totalPages = Math.ceil(data?.length / itemsPerPage);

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
    data.forEach((mention) => {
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
    data?.length > 0 &&
    data.every((mention) => selectedMentions[mention.id]);
  const cookies = new Cookies();
  return (
    <>
      <div className="flex items-center justify-between md:flex-col md:items-start">
        {/* بخش عنوان */}
        <div className="flex items-center md:mb-4">
          <MentionsIcon width="25px" height="25px" fill="#2e3f59" />
          <span className="pageTitle">{t("title")}</span>
          <span className="font-IRANYekanExtra text-secondColor ml-2"></span>
          <span className="font-IRANYekanExtra text-mainColor text-[15px]">
            {/* مسعود پزشکیان */}
          </span>
        </div>

        {/* بخش مرتب‌سازی و وضعیت */}
        <div className="flex items-center">
          <div className="flex items-center gap-1">
            {/* باکس مرتب‌سازی */}
            <div className="flex items-center relative">
              <span className={`font-IRANYekanExtra text-secondColor md:text-sm ${isFA ? "ml-2" : "mr-2"} `}>
                {t("sort.label")}
              </span>
              <div className="relative">
                <div
                  className="border border-midGray rounded-[5px] w-[120px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
                  onClick={toggleSortDropdown}
                >
                  <span className="text-midGray">
                    {(sortOptions.find(o => o.key === selectedSortOption) || {}).label}
                  </span>
                  <FaCaretDown fill="#c1c1c1" />
                </div>

                {/* دراپ‌داون مرتب‌سازی */}
                {isSortDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-[120px] bg-white rounded-md shadow-dropbox-shadow z-10">
                    <ul>
                      {sortOptions.map((opt) => (
                        <li
                          key={opt.key}
                          onClick={() => handleSelectSortOption(opt.key)}
                          className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                        >
                          {opt.label}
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
                  {(statusOptions.find(o => o.key === selectedStatusOption) || {}).label}                  <FaCaretDown fill="#c1c1c1" />
                </div>

                {/* دراپ‌داون وضعیت خواندن */}
                {isStatusDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-[120px] bg-white rounded-md shadow-dropbox-shadow z-10">
                    <ul>
                      {statusOptions.map((opt) => (
                        <li
                          key={opt.key}
                          onClick={() => handleSelectStatusOption(opt.key)}
                          className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-sm"
                        >
                          {opt.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>








        </div>
      </div>


      {currentData ? currentData?.map((mention, index) => (
        <MentionCard
          id={mention.id}
          recheck={recheck} setRecheck={setRecheck}
          likerecheck={likerecheck} setLikeRecheck={setLikeRecheck}
          key={index}
          imageSrc={mention["source_type"]}
          title={mention["source_name"]}
          socialName={mention["source_type"]}
          follower={mention["author_followers"]}
          influence={t('card.influencePrefix') + mention["author_score"]}
          date={defaultLanguage == "fa" ? toJalali(mention["published_at"]?.split("T")[0]) : mention["published_at"]?.split("T")[0]}
          time={mention["published_at"]?.split("T")[1].substring(0, 5)}
          emotion={mention["sentiment"]}
          text={mention["short_description"]}
          mainText={mention["description"]}
          comment={mention["comments_count"]}
          authorUrl={mention["author_url"]}
          url={mention["url"]}
          like={mention.likes}
          share={mention.shares}
          onDelete={() => handleDelete(index)}
          isSelected={!!selectedMentions[mention.id]}
          onSelect={(isChecked) =>
            handleSelectSingle(mention.id, isChecked)
          }
          commentLink={mention.commentLink}
          isLikeds={mention.favourite}
          tags={mention.tags}
          tagAll={tagss}
        // tags={["سیاسی"]}
        />
      )) : null}
      <div className="shadow-medium-shadow py-2 px-3 rounded-md flex justify-between items-center">
        {/* <div className="flex item-center">
          <span className="text-secondColor mr-1 font-IRANYekanBold text-sm md:text-xs">
          {t("pagination.perPageLabel")}
          </span>
          <div
            className="border border-midGray rounded-[5px] w-[40px] h-[25px] font-IRANYekanMedium text-midGray px-[5px] flex items-center justify-between cursor-pointer mr-2"

          >
            <span className={`text-midGray text-[10px] ${isFA ? "font-IRANYekanMedium" : "font-EnglishFont"}`}>10</span>
            <FaCaretDown fill="#c1c1c1" fontSize={10} />
          </div>
        </div> */}
        <div className={`flex w-full justify-center ${isFA ? "flex-row-reverse" : "flex-row"}`}>
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="px-2 py-2 bg-gray-300 rounded-l-md"
          >
            {isFA ? <FaArrowLeft fill={"#c1c1c1"} fontSize={12} /> : <FaArrowLeft fill={"#c1c1c1"} fontSize={12} />}
          </button>
          {Array.from({ length: currentGroupEnd - currentGroupStart + 1 }, (_, i) => (
            <button
              key={i}
              onClick={() => handlePageClick(currentGroupStart + i)}
              className={`px-1 py-2 ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} ${currentPage === currentGroupStart + i ? " text-mainColor" : "text-[#c1c1c1]"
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
            {isFA ? <FaArrowRight fill={"#c1c1c1"} fontSize={12} /> : <FaArrowRight fill={"#c1c1c1"} fontSize={12} />}
          </button>
        </div>
        {/* <div className="flex items-center mr-4">
          <input
            checked={areAllSelected}
            onChange={handleSelectAll}
            type="checkbox"
            id="checkbox1"
            className=" h-4 w-4 text-[#c1c1c1] border-midGray rounded focus:ring-2 focus:ring-blue-500"
          />
          <label htmlFor="checkbox1" className="flex items-center">

            <span className="text-secondColor mr-1 md:mr-2 font-IRANYekanBold text-sm md:text-xs">
            {t("pagination.selectAll")}
            </span>
          </label>
        </div> */}

      </div>
    </>
  );
};

export default AllMentions;
