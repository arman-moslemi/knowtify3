import Earth from "../../assets/img/earth.jpg";
import { InputWithIcon } from "../General";
import { useState } from "react";
import ButtonMain from "../General/ButtonMain";
import { axiosReq } from "../../../src/commons/axiosReq"
import { ImSpinner8 } from "react-icons/im"; // آیکون اسپینر
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import { useTranslation } from "react-i18next";
const Setup = () => {
  const { t, i18n } = useTranslation("setUpProject");
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";
  const [name, setName] = useState("");
  const [keywordInput, setKeywordInput] = useState("");
  const [keywords, setKeywords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    keyword: "",
  });
  let navigate = useNavigate();
  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    if (!value) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        name: "نام پروژه نباید خالی باشد!",
      }));
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        name: "",
      }));
    }
  };

  const handleKeywordInputChange = (e) => {
    const value = e.target.value;

    // وقتی ویرگول تایپ شد، کلمه را به لیست اضافه کن
    if (value.includes(",")) {
      const newKeyword = value.replace(",", "").trim(); // حذف ویرگول و فضای اضافی
      if (newKeyword && !keywords.includes(newKeyword)) {
        setKeywords((prevKeywords) => [...prevKeywords, newKeyword]);
      }
      setKeywordInput(""); // پاک کردن اینپوت
    } else {
      setKeywordInput(value); // به‌روزرسانی مقدار اینپوت
    }
  };

  const handleKeywordKeyDown = (e) => {
    if (e.key === "Backspace" && !keywordInput && keywords.length > 0) {
      // حذف آخرین کلمه کلیدی
      setKeywords((prevKeywords) => prevKeywords.slice(0, -1));
    }
  };

  const removeKeyword = (keywordToRemove) => {
    setKeywords((prevKeywords) =>
      prevKeywords.filter((keyword) => keyword !== keywordToRemove)
    );
  };

  const validateForm = () => {
    const newErrors = {
      name: "",
      keyword: "",
    };
    if (!name) {
      newErrors.name = "نام پروژه نباید خالی باشد!";
    }
    if (keywords.length === 0) {
      newErrors.keyword = "حداقل یک کلمه کلیدی وارد کنید!";
    }
    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (validateForm()) {
  //     setLoading(true); // شروع لودینگ
  //     setTimeout(() => {
  //       console.log("فرم با موفقیت ارسال شد", { name, keywords });
  //       setLoading(false); // پایان لودینگ
  //     }, 2000);
  //   }
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true); // شروع لودینگ
      console.log(keywords)

      const payload = {
        name: name,
        description: "",
        required_key_words: keywords,
      };

      const response = await axiosReq("alert", "post", payload);

      setLoading(false); // پایان لودینگ

      if (response?.status === 200 || response?.status === 201) {
      
        console.log("پروژه با موفقیت ایجاد شد", response.data);
        const cookies = new Cookies();

        cookies.set("projectId", response.data["alert_id"], { path: "/" });
        cookies.set("projectName", name, { path: "/" });
        navigate("../dashboard/mentions", { state: { id: response.data["alert_id"] } });
      } else {
        alert("خطا در ایجاد پروژه. لطفاً دوباره تلاش کنید.");
        console.log("API error", response);
      }
    }
  };

  return (
    <>
      <div dir={dir} className="bg-white rounded-md w-[60%] xl:w-[95%] mx-auto p-[40px] xs:p-[20px] xs:pt-0 mt-[40px] flex items-center justify-between">
        <div className="w-1/2 md:w-full">
          <form onSubmit={handleSubmit}>
            <InputWithIcon
              label={t('form.name_label')}
              placeholder={t('form.name_placeholder')}
              type="text"
              value={name}
              onChange={handleNameChange}
              width="100%"
              marginBlock="30px"
              rtl={isFA}
              error={errors.name} // پیام خطا
            />
            <div>
              <label className="block mb-2 text-sm font-medium text-black font-IRANYekanExtra">
              {t('form.name_placeholder')}
              </label>
              <div
                className="scrollable  flex overflow-y-hidden overflow-x-auto  items-center border rounded-md px-2 py-1  w-[100%] h-auto
                  border-inputBorder"
                style={{ minHeight: "40px" }}
              >
                {keywords.map((keyword, index) => (
                  <div
                    key={index}
                    className="bg-[#f4f4f4] mx-1 text-black font-IRANYekanNormal w-auto text-sm px-2 py-1 rounded-full flex items-center "
                  >
                    {keyword}
                    <button
                      type="button"
                      onClick={() => removeKeyword(keyword)}
                      className="mr-2 text-red hover:text-red-700 font-bold"
                    >
                      &times;
                    </button>
                  </div>
                ))}
                <input
                  type="text"
                  value={keywordInput}
                  onChange={handleKeywordInputChange}
                  onKeyDown={handleKeywordKeyDown} // اتصال تابع برای Backspace
                  placeholder={keywords.length === 0 ? t('form.keywords_placeholder') : ""}
                  className="outline-none border-none flex-grow font-IRANYekanNormal text-sm"
                  style={{ Width: "100%" }}
                />
              </div>
              {errors.keyword && (
                <p className="text-bronze font-IRANYekanNormal text-xs mt-1">
                  {errors.keyword}
                </p>
              )}
              <p className="text-xs text-gray2 font-IRANYekanMedium mt-1">
                {t('form.keywords_hint')}
              </p>
            </div>

            <div className="w-[120px] xs:w-[100%] xs:h-[40px] h-[35px] mt-4 xs:mt-6">
              <ButtonMain type="submit" disabled={loading} text={"15px"}
              // btFunction={()=>navigate("../dashboard/projects")}
              >
                {loading ? (
                  <ImSpinner8 className="animate-spin" size={16} />
                ) : (
                  t('form.submit')
                )}
              </ButtonMain>
            </div>
          </form>
        </div>

        <div className="w-1/2 md:hidden">
          <img src={Earth} style={{ width: "100%" }} />
        </div>
      </div>
    </>
  );
};

export default Setup;
