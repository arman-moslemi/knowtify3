import { FaUsers } from "react-icons/fa";
import { useState, useEffect } from "react";
import { axiosReq } from "../../../commons/axiosReq";
import { axiosReqAdmin } from "../../../commons/axiosReqAdmin";
import {
  ButtonMain,
  RegisterRowTitles,
  RegisterRowTitle,
  InputWithIcon,
  MainModal,
  EditSubscriptionEnterModal
} from "../../../components";

const EditSubscription = (props) => {
  const [showEnterModal, setShowEnterModal] = useState(false);
  const [type, setType] = useState("");
  const [data, setData] = useState({
    "topics-number": "",
    "key-words-number": "",
    "mentions-number": "",
    "reports-number": "",
    "mentions-update-time": "",
    "chat-bot-answers": "",
    "chart-analysis": false,
    "ai-driven-features": false,
    "platform-filtering": false,
    "date-filtering": false,
    "sentiment-filtering": false,
    "sentiment-analysis": false,
    "hashtag-cloud": false,
    "words-cloud": false,
    "competitors-comparison": false,
    "similar-mentions": false,
    "intelligent-polling": false,
    "author-analysis": false,
    "report-customization": false,
    "monthly-cost": "",
    "three-months-discount": "",
    "yearly-discount": "",
  });

  const chekType = () => {
    if (props?.title === "برنزی") setType("bronze");
    else if (props?.title === "نقره ای") setType("silver");
    else if (props?.title === "طلایی") setType("golden");
  };

  const normalizeBooleans = (obj) => {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [
        k,
        v === "true" ? true : v === "false" ? false : v,
      ])
    );
  };

  const getData = async (type) => {
    try {
      const response = await axiosReq(`account/type/${type}`, "get");
      console.log(response.data)
      if (response?.status === 200 || response?.status === 204) {
        const normalized = normalizeBooleans(response?.data || {});
        setData((prev) => ({ ...prev, ...normalized }));
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    chekType();
  }, [props?.title]);

  useEffect(() => {
    if (type) getData(type);
  }, [type]);

  const enterModalFunction = () => setShowEnterModal(false);

  const handleSave = async () => {
    try {
      const payload = normalizeBooleans(data);
      const response = await axiosReqAdmin(`account/type/${type}`, "put", payload);
      if (response?.status === 200) alert("ذخیره شد!");
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  // ✅ Updated: allow deselecting radio buttons
  const handleRadioChange = (keyName, value) => {
    setData((prev) => ({
      ...prev,
      [keyName]: prev[keyName] === value ? undefined : value,
    }));
  };

  const handleInputChange = (keyName, value) => {
    setData((prev) => ({ ...prev, [keyName]: value }));
  };

  return (
    <div className="px-5 c550:px-0">
      <div className="bg-white rounded-[10px]">

        {/* Header */}
        <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
          <div className="flex items-center">
            <FaUsers fill="#395953" size={"24"} />
            <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">
              ویرایش اشتراک
            </p>
          </div>
          <div className="w-[107px] h-[40px]">
            <ButtonMain btFunction={handleSave}>
              <p className="text-[15px] font-IRANYekanExtra">ذخیره</p>
            </ButtonMain>
          </div>
        </div>

        {/* Body */}
        <div className="pt-[40px] px-[45px] sm:px-[5px] pb-[60px] flex b1115:flex-col">

          <div className="flex">
            {/* Left titles */}
            {props?.title === "ویژه" ? (
              <div className="mt-[120px] w-[330px] ml-[35px] c550:ml-2">
                <div>
                  <div><RegisterRowTitle>تعداد موضوعات</RegisterRowTitle></div>
                  <div><RegisterRowTitle>تعداد کلمات کلیدی به ازای هر موضوع</RegisterRowTitle></div>
                  <div><RegisterRowTitle>تعداد پیام های رصد شده هر موضوع</RegisterRowTitle></div>
                  <div><RegisterRowTitle>تعداد گزارش PDF/Excel در ماه</RegisterRowTitle></div>
                  <div><RegisterRowTitle>نرخ به روز رسانی داده</RegisterRowTitle></div>
                </div>
              </div>
            ) : (
              <div className="mt-[120px] w-[330px] ml-[35px] c550:ml-2">
                <RegisterRowTitles />
              </div>
            )}

            {/* Right content */}
            <div
              className={`w-[190px] c550:w-[150px] ${
                props?.title === "ویژه" ? "h-[374px]" : "h-[1135px]"
              } rounded-[10px] bg-white shadow-row flex flex-col items-center`}
            >
              {/* Title */}
              <div
                className={`w-[154px] relative h-[89px] rounded-[10px] flex justify-center items-center -mt-[18px] ${
                  props?.title === "برنزی"
                    ? "bg-gradient-to-l from-bronze to-bronzs"
                    : props?.title === "نقره ای"
                    ? "bg-gradient-to-l from-silvere to-silvers"
                    : props?.title === "طلایی"
                    ? "bg-gradient-to-l from-golde to-golds"
                    : props?.title === "الماسی"
                    ? "bg-gradient-to-l from-diamonde to-diamonds"
                    : "bg-gradient-to-l from-speciale to-specials"
                }`}
              >
                <p className="text-[30px] font-IRANYekanExtra text-white">
                  {props?.title}
                </p>
                <div className=" w-4 h-4 bg-transparent right-0 -mb-[40.5px] shadow-4xl absolute rounded-br-[12px]"></div>
                <div className=" w-4 h-4 bg-transparent left-0 -mb-[40.5px] shadow-4xl2 absolute rounded-bl-[12px]"></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 right-0 -skew-y-12 "></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 left-0 skew-y-12 "></div>
              </div>

              {/* Inputs & radios */}
              <div className="w-full">

                {/* Topics number */}
                <div className="h-[70px] w-full mt-[20px] flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                  
                    <InputWithIcon
                      value={data["topics-number"]}
                      placeholder={"تایپ کنید"}
                      width="110px"
                      h="27"
                      onChange={(e) =>
                        handleInputChange("topics-number", e.target.value)
                      }
                    />
                  
                </div>
                

                {/* Numbers */}
                {[
                  "key-words-number",
                  "mentions-number",
                  "reports-number",
                ].map((key) => (
                  <div
                    key={key}
                    className="h-[54px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray"
                  >
                    <InputWithIcon
                      value={data[key]}
                      placeholder={"تایپ کنید"}
                      width="110px"
                      h="27"
                      onChange={(e) =>
                        handleInputChange(key, e.target.value)
                      }
                    />
                  </div>
                ))}

                <div className="h-[54px] w-full  flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <p className="font-IRANYekanMedium text-[14px] ml-1">هر</p>
                    <InputWithIcon
                      value={data["mentions-update-time"]}
                      placeholder={"تایپ کنید"}
                      width="60px"
                      h="27"
                      onChange={(e) =>
                        handleInputChange("topics-number", e.target.value)
                      }
                    />
                    <p className="font-IRANYekanMedium text-[14px] mr-1">ساعت</p>
                  
                </div>

                <div className="h-[54px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                  
                    <InputWithIcon
                      value={data["chat-bot-answers"]}
                      placeholder={"تایپ کنید"}
                      width="110px"
                      h="27"
                      onChange={(e) =>
                        handleInputChange("topics-number", e.target.value)
                      }
                    />
                  
                </div>

                {/* Radios */}

                {
                  [
                    { name: "chart-analysis", key: "competitors-comparison" },
                    { name: "ai-driven-features", key: "competitors-comparison" },
                    { name: "platform-filtering", key: "hashtag-cloud" },
                    { name: "date-filtering", key: "words-cloud" },
                    { name: "sentiment-filtering", key: "sentiment-analysis" },
                    { name: "sentiment-analysis", key: "similar-mentions" },
                    { name: "hashtag-cloud", key: "author-analysis" },
                    { name: "words-cloud", key: "report-customization" },
                    { name: "competitors-comparison", key: "intelligent-polling" },
                    { name: "similar-mentions", key: "ai-driven-answers" },
                    { name: "intelligent-polling", key: "platform-filtering" },
                    { name: "author-analysis", key: "date-filtering" },
                    { name: "report-customization", key: "sentiment-filtering" },
                  ].map((radio,index) => (
                    <div
                      // key={radio.key}
                      className="h-[54px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray"
                    >
                      <div className="flex items-center justify-center">
                        <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px]">
                          <input
                            className="w-[15px] h-[15px] ml-[5px]"
                            type="radio"
                            //  name={index+"T"}
                             value={true}
                            checked={ data[radio.key] == true}
                            onChange={() =>
                              handleRadioChange(radio.key, true)
                              // alert(data[radio.key] )
                            }
                          />
                          بله
                        </label>
                        <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                          <input
                            className="w-[15px] h-[15px] ml-[5px]"
                            type="radio"
                            // name={index+"T"}
                            value={false}
                            checked={data[radio.key] == false}

                            onChange={() =>
                              handleRadioChange(radio.key, false)
                              // alert(data[radio.key] )
                            }
                          />
                          خیر
                        </label>
                      </div>
                    </div>
                  ))

                }
              </div>
            </div>
          </div>

          {/* Costs */}
          {props?.title !== "ویژه" && (
            <div className="mr-[70px] b1115:mr-0 b1115:mt-[40px] mt-[95px]">
              {[
                { label: "هزینه خرید اشتراک یک ماهه", key: "monthly-cost" },
                { label: "درصد تخفیف اشتراک سه ماهه", key: "three-months-discount" },
                { label: "درصد تخفیف اشتراک سالانه", key: "yearly-discount" },
              ].map((item) => (
                <div key={item.key} className="flex items-center mb-[32px]">
                  <p className="font-IRANYekanExtra text-[17px] w-[226px] ml-2">
                    {item.label}
                  </p>
                  <div>
                    <InputWithIcon
                      value={data[item.key]}
                      placeholder={"اینجا بنویسید"}
                      onChange={(e) =>
                        handleInputChange(item.key, e.target.value)
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showEnterModal && (
        <MainModal
          title={"تعداد موضوعات"}
          buttonName={"ذخیره"}
          setShowModal={setShowEnterModal}
          modalFunction={enterModalFunction}
        >
          <EditSubscriptionEnterModal />
        </MainModal>
      )}
    </div>
  );
};

export default EditSubscription;

