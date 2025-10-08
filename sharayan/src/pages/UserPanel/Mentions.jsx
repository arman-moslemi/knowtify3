import { useState, useEffect } from "react";
import { Filter } from "../../components/Dashboard";
import { AllMentions, ButtonMain } from "../../components";
import { useLocation, Link } from "react-router-dom";
import Cookies from "universal-cookie";
import Gif from "../../assets/img/robot.gif";
import { axiosReq } from "../../commons/axiosReq";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const Mentions = () => {
  const [filterOpen, setFilterOpen] = useState(true);
  const [recheck, setRecheck] = useState(true);
  const [likerecheck, setLikeRecheck] = useState(true);
  const [loading, setLoading] = useState(true); // وضعیت لودینگ
  const { state } = useLocation();
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();


  const cookies = new Cookies();

  // شبیه‌سازی لود شدن دیتا
  // useEffect(() => {
  //   if (loading) {
  //     console.log(loading)
  //     const timer = setTimeout(() => {
  //       // setLoading(false);
  //       getMentions();

  //     }, 2500); // بعد از ۲.۵ ثانیه لودینگ تمام میشه
  //     return () => setInterval(timer);

  //   }
  // }, []);


  const toggleFilter = () => {
    setFilterOpen((prev) => !prev);
  };
  const [count, setCount] = useState();
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [data, setData] = useState([]);
  const [tags, setTags] = useState([]);
  const [filters, setFilters] = useState({
    started_at: "",
    finished_at: "",
    sources: ["twitter", "telegram", "instagram", "reddit", "website"],
    sentiment: [-1, 0, 1],
    tags: [],
    author_score_min: 0,
    author_score_max: 100,
    sort: "published_at",
    favourite: null
  });


  useEffect(() => {
    if (data && (!Array.isArray(data) || data.length > 0)) return;

    // immediate attempt
    getMentions();

    const id = setInterval(() => {
      getMentions();
    }, 10000);

    return () => clearInterval(id);
  }, [data /*, state?.project?.id */]);
  const getMentions = async () => {
    try {

      console.log(filters)
      if (filters.sources == [] || filters.sentiment == [] || filters.author_score_min == filters.author_score_max) {
        console.log(88)
        setData([])
      }
      else {
        console.log(state)
        const cookies = new Cookies();
        // const response = await axiosReq("mention/" + state?.project?.id + "/340", "get");
        const response = await axiosReq("mentions/" + cookies.get("projectId"), "post", {

          // started_at: "2025-08-26 00:00:00.000",
          started_at: filters.started_at + " " + "00:00:00.000",
          finished_at: filters.finished_at + " " + "00:00:00.000",
          sources: filters.sources,
          sentiment: filters.sentiment,
          tags: filters.tags,
          author_score_min: filters?.author_score_min,
          author_score_max: filters?.author_score_max,
          sort: filters?.sort,
          favourite: filters?.favourite

        });
        console.log(response)

        if ((response?.status === 200 || response?.status === 204)) {
          // var ss = [];
          // ss.push(response.data)
          if (response.data != null) {

            setLoading(false)
          }
          setData(response.data);
          const response2 = await axiosReq("alert/tags/" + cookies.get("projectId"), "get")
          setTags(response2?.data?.tags)
        }
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };
  useEffect(() => {
    if (filters.sources == [] || filters.sentiment == [] || filters.author_score_min == filters.author_score_max) {
      console.log(88)
      setData([])
    }
    getMentions();
    setCurrentPage(1);
  }, [filters, recheck]);
  useEffect(() => {
    if (filters.sources == [] || filters.sentiment == [] || filters.author_score_min == filters.author_score_max) {
      console.log(88)
      setData([])
    }
    getMentions();
  }, [likerecheck]);
  // const getFilters = async () => {
  //   try {


  //     const response3 = await axiosReq("Experts/GetRequestStatuses", "get");

  //     if (response3?.status === 200 || response3?.status === 204) {
  //       var sta = []
  //       response3.data?.map((item, index) => {
  //         sta.push({
  //           id: item.userInsuranceStatusId,
  //           name: item.statusDescription,
  //         })
  //       })
  //       // setStatues(sta);
  //     }

  //   } catch (error) {
  //     console.error("Error fetching user data:", error);
  //   }
  // };
  // useEffect(() => {
  //   getFilters();
  // }, []);
  const startOfDay = (d) => {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  };
  const endOfDay = (d) => {
    const x = new Date(d);
    x.setHours(23, 59, 59, 999);
    return x;
  };
  const getPredefinedRange = (label) => {
    const now = new Date();
    switch (label) {
      case "امروز": {
        return { start: startOfDay(now), end: endOfDay(now) };
      }
      case "روز گذشته": {
        const y = new Date(now);
        y.setDate(y.getDate() - 1);
        return { start: startOfDay(y), end: endOfDay(y) };
      }
      case "7 روز گذشته": {
        // شامل امروز: ۷ روز کامل تا پایان امروز
        const s = new Date(now);
        s.setDate(s.getDate() - 6);
        return { start: startOfDay(s), end: endOfDay(now) };
      }
      case "30 روز گذشته": {
        const s = new Date(now);
        s.setDate(s.getDate() - 29);
        return { start: startOfDay(s), end: endOfDay(now) };
      }
      // case "سال گذشته": {
      //   const s = new Date(now);
      //   s.setFullYear(s.getFullYear() - 1);
      //   return { start: startOfDay(s), end: endOfDay(now) };
      // }
      default:
        return null;
    }
  };
  const formatDateForAPI = (date) => date.toISOString().slice(0, 10);

  const applyRangeToFilter = (start, end) => {
    // به تاریخ روزانه normalize می‌کنیم
    const s = startOfDay(start);
    const e = endOfDay(end);

    setFilters((prev) => ({
      ...prev,
      started_at: formatDateForAPI(s),
      finished_at: formatDateForAPI(e),
    }));
  };
  useEffect(() => {
    // set default range = 7 days ago until today
    const range = getPredefinedRange("7 روز گذشته");
    if (range) {
      applyRangeToFilter(range.start, range.end);
    }
  }, []);

  const { t } = useTranslation("mention");

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-lg font-IRANYekanExtra text-secondColor mb-4">
            {t("loading.title")}
          </p>
          <p className="text-sm text-gray-500 font-IRANYekanBold">
            {t("loading.subtitle")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className={`px-[20px] md:px-3 mt-4 grid ${filterOpen ? "grid-cols-7" : "grid-cols-12"
          } gap-4 b1115:flex b1115:flex-col-reverse`}
      >
        <div
          className={`transition-all duration-300 ${filterOpen ? "col-span-5" : "col-span-11"
            }`}
        >
          <div className="bg-lightYellow border-r-[5px] md:pb-4 mb-4 items-center border-mainColor md:block rounded-xl w-full px-[15px] min-h-[70px] flex flex-wrap justify-between">
            <div className="flex items-center w-[80%] md:w-[100%] md:mx-auto md:justify-center xs:block">
              <img src={Gif} alt="" className="w-[60px] xs:w-[30%] xs:mx-auto" />
              <p className="font-IRANYekanBold text-[14px] text-secondColor">
                {t("banner.text")}
              </p>
            </div>
            <div className="w-[90px] h-[40px] md:mx-auto xs:mt-5">
              <ButtonMain btFunction={() => navigate("/dashboard/chatbotMentions")}>
                {t("banner.cta")}
              </ButtonMain>
            </div>
          </div>

          <div className="bg-white rounded-xl p-[20px]">
            <AllMentions data={data} recheck={recheck} setRecheck={setRecheck} tagss={tags}
              likerecheck={likerecheck} setLikeRecheck={setLikeRecheck} setFilters={setFilters} filters={filters} currentPage={currentPage} setCurrentPage={setCurrentPage} />
          </div>
        </div>

        <div
          className={`bg-white rounded-xl transition-all duration-300 ${filterOpen ? "col-span-2" : "col-span-1"
            }`}
        >
          <Filter onToggleFilter={toggleFilter} setFilters={setFilters} filters={filters} tagss={tags} recheck={recheck} setRecheck={setRecheck} />
        </div>
      </div>
    </>
  );
};

export default Mentions;
