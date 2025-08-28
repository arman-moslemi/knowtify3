import { useState, useEffect } from "react";
import { Filter } from "../../components/Dashboard";
import { AllMentions, ButtonMain } from "../../components";
import { useLocation, Link } from "react-router-dom";
import Cookies from "universal-cookie";
import Gif from "../../assets/img/robot.gif";
import { axiosReq } from "../../commons/axiosReq";

const Mentions = () => {
  const [filterOpen, setFilterOpen] = useState(true);
  const [loading, setLoading] = useState(true); // وضعیت لودینگ
  const { state } = useLocation();

  const cookies = new Cookies();

  // شبیه‌سازی لود شدن دیتا
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setLoading(false);
  //   }, 2500); // بعد از ۲.۵ ثانیه لودینگ تمام میشه
  //   return () => clearTimeout(timer);
  // }, []);

  const toggleFilter = () => {
    setFilterOpen((prev) => !prev);
  };
  const [count, setCount] = useState();
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({
    started_at: "",
    finished_at: "",
    sources: [],
    sentiment: [],
    tags: [],
    author_score_min: 0,
    author_score_max: 0,
    sort: ""
  });

  const getMentions = async () => {
    try {
      console.log(state)
      const cookies = new Cookies();
      // const response = await axiosReq("mention/" + state?.project?.id + "/340", "get");
      const response = await axiosReq("mentions/" + state?.project?.id, "post", {

        // started_at: "2025-08-26 00:00:00.000",
        started_at: filters.started_at + " " + "00:00:00.000",
        finished_at: filters.finished_at + " " + "00:00:00.000",
        sources: ["twitter", "telegram", "instagram"],
        sentiment: [-1, 0, 1],
        tags: [],
        author_score_min: 0,
        author_score_max: 100,
        sort: "published_at"

      });
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        // var ss = [];
        // ss.push(response.data)
        setLoading(false)
        setData(response.data);
      }

    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };
  useEffect(() => {
    getMentions();
  }, [filters]);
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


  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-lg font-IRANYekanExtra text-secondColor mb-4">
            ⏳ در حال استخراج اطلاعات، لطفا صبور باشید...
          </p>
          <p className="text-sm text-gray-500 font-IRANYekanBold">
            پس از آماده شدن اطلاعات به شما اطلاع می‌دهیم.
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
          <div className="bg-lightYellow border-r-[5px] mb-4 items-center border-mainColor rounded-xl w-full px-[15px] h-[70px] flex flex-wrap justify-between">
            <div className="flex items-center w-[80%]">
              <img src={Gif} alt="" className="w-[60px]" />
              <p className="font-IRANYekanBold text-[14px] text-secondColor">
                دستیار هوشمند ما اینجاست تا خلاصه پیام‌ها را راحت و سریع به شما
                نمایش بدهد!
              </p>
            </div>
            <div className="w-[90px] h-[40px]">
              <ButtonMain>
                <Link to={"/dashboard/chatbotMentions"}>شروع !</Link>
              </ButtonMain>
            </div>
          </div>

          <div className="bg-white rounded-xl p-[20px]">
            <AllMentions data={data} />
          </div>
        </div>

        <div
          className={`bg-white rounded-xl transition-all duration-300 ${filterOpen ? "col-span-2" : "col-span-1"
            }`}
        >
          <Filter onToggleFilter={toggleFilter} setFilters={setFilters} filters={filters} />
        </div>
      </div>
    </>
  );
};

export default Mentions;
