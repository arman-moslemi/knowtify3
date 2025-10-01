import { useState } from "react";
import { useTranslation } from "react-i18next";

const RegisterRowOrderModal = ({ setDays, data }) => {


  const { t, i18n } = useTranslation("registerTable");
  const isFA = (i18n.language || "fa").startsWith("fa");

  const handleChange = (value) => {
    if (value === "monthly") setDays(30);
    if (value === "quarterly") setDays(90);
    if (value === "yearly") setDays(365);
  };

  const P = t("purchase_modal.prices", { returnObjects: true });
  const L = t("purchase_modal.plan_options", { returnObjects: true });
  return (
    <div className="px-[20px] pb-[24px] pt-[26px]">
      <div className="flex justify-between items-center mb-5">
        <label className={`flex items-center justify-center ${isFA ? "font-IRANYekanBold" : "font-EnglishFont"} text-[15px]`}>
          <input
            className={`w-[15px] h-[15px] ${isFA ? "ml-[15px]" : "mr-[15px]"}`}
            type="radio"
            name="plan"
            value="monthly"
            onChange={(e) => handleChange(e.target.value)}
          />
          {L.monthly}
        </label>
        <div>
          <p className={`${isFA ? "font-IRANYekanBold" : "font-EnglishFont"} text-[15px]`}>
            {data.monthly_cost} {P.currency_suffix}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-5">
        <label className={`flex items-center justify-center ${isFA ? "font-IRANYekanBold" : "font-EnglishFont"} text-[15px]`}>

          <input
            className={`w-[15px] h-[15px] ${isFA ? "ml-[15px]" : "mr-[15px]"}`}
            type="radio"
            name="plan"
            value="quarterly"
            onChange={(e) => handleChange(e.target.value)}
          />
          {L.quarterly}
        </label>
        <div className="flex flex-col items-end">
          <div className={`flex -mb-[5px] ${isFA ? "" : "justify-end w-full"}`}>
            <div className="w-auto px-2 h-[17px] bg-redBg rounded-[50px] flex items-center justify-center ml-[3px]">
              <p className={`${isFA ? "font-IRANYekanBold" : "font-EnglishFont"} text-[12px] text-white`}>{data.three_months_discount} %</p>
            </div>
            <p className={`text-gray2 text-[14px] line-through ${isFA ? "font-IRANYekanBold" : "font-EnglishFont ml-[10px]"}`}>
              {data.three_months_cost} {P.currency_suffix}
            </p>
          </div>
          <p className={`${isFA ? "font-IRANYekanBold" : "font-EnglishFont"} text-[15px]`}>
            {(data.three_months_cost) - (data.three_months_discounted_cost)} {P.currency_suffix}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <label className={`flex items-center justify-center ${isFA ? "font-IRANYekanBold" : "font-EnglishFont"} text-[15px]`}>

          <input
            className={`w-[15px] h-[15px] ${isFA ? "ml-[15px]" : "mr-[15px]"}`}
            type="radio"
            name="plan"
            value="yearly"
            onChange={(e) => handleChange(e.target.value)}
          />
          {L.yearly}

        </label>
        <div className="flex flex-col items-end">
          <div className={`flex -mb-[5px] ${isFA ? "" : "justify-end w-full"}`}>
            <div className="w-auto px-2 h-[17px] bg-redBg rounded-[50px] flex items-center justify-center ml-[3px]">
              <p className={`${isFA ? "font-IRANYekanBold" : "font-EnglishFont"} text-[12px] text-white`}>{data.yearly_discount
              } %</p>
            </div>
            <p className={`text-gray2 text-[14px] line-through ${isFA ? "font-IRANYekanBold" : "font-EnglishFont ml-[10px]"}`}>
              {data.yearly_cost} {P.currency_suffix}
            </p>
          </div>
          <p className={`${isFA ? "font-IRANYekanBold" : "font-EnglishFont"} text-[15px]`}>
            {(data.yearly_cost) - (data.yearly_discounted_cost)} {P.currency_suffix}
          </p>
        </div>
      </div>

      {/* debug: show selected days */}
      {/* {days && (
                <p className="mt-4 text-sm font-IRANYekanBold text-mainColor">
                    انتخاب شما: {days} روز
                </p>
            )} */}
    </div>
  );
};

export default RegisterRowOrderModal;