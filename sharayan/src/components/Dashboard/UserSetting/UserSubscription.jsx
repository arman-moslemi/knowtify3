import StarImg from "../../../assets/img/StarImg.png"
import { ButtonMain } from "../../../components"
import { useTranslation } from "react-i18next"
const UserSubscription = () => {
    const { t, i18n } = useTranslation("userSetting");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
  
    // اینها را بعداً از API بگیر
    const planKey = "silver"; // مثلا از سرور می‌آد: "bronze" | "silver" | "gold" | "diamond"
    const daysLeft = 30;
    return (
        <>
          <div dir={dir} className="flex xs:flex-col items-center justify-between">
      <div className="flex items-center">
        <img src={StarImg} className="w-[60px]" alt="" />
        <div className={`${isFA ? "mr-[10px]" : "ml-[10px]"} flex flex-col`}>
          <span className={`${isFA ? "font-IRANYekanBold" : "font-EnglishFont font-semibold"} text-[15px] text-black`}>
            {t("subscription.current", { plan: t(`subscription.plans.${planKey}`) })}
          </span>
          <span className={`${isFA ? "font-IRANYekanMedium" : "font-EnglishFont"} text-[15px] text-black`}>
            {t("subscription.days_left", { days: daysLeft })}
          </span>
        </div>
      </div>

      <div className={`w-[160px] xs:w-full h-[40px] ${isFA ? "mr-auto" : "ml-auto"} mt-5 xs:mt-10`}>
        <ButtonMain>{t("subscription.renew")}</ButtonMain>
      </div>
    </div>
        </>
    )
}

export default UserSubscription;
