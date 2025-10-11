import Cross from "../../assets/icon/User/Cross";
import { ButtonMain } from "../../components";
import { useTranslation } from "react-i18next";

const MainModal = (props) => {
  const { t } = useTranslation("modal");

  // نوع اکشن معنایی؛ اگر ندادی، null میشه
  const actionType = props.primaryAction || null;

  // برگرداندن متن دکمه‌ی اصلی از i18n؛
  // اگر props.buttonName دادی، همان را نشان می‌دهیم (ترجمه‌شده از بیرون)
  const primaryLabel = props.buttonName || (actionType ? t(`actions.${actionType}`) : null);

  // تعیین رنگ دکمه‌ی اصلی براساس نوع
  const primaryColor =
    actionType === "delete" ? "red" : undefined; // بقیه پیش‌فرض

  // عرض دکمه را وابسته به متن نکن؛ min-w و padding بده
  const primaryBtnClass = "min-w-[120px] h-[33px]";

  return (
    <>
      <div
        className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none"
        role="dialog" aria-label={t("aria.dialog_label")}
      >
        <div
          className={`relative  ${props.w === "22%"
            ? "w-[28%] minxl:w-[40%] h800:w-[60%] c550:w-[92%]"
            : props.w === "40%"
              ? "w-[40%] xl:w-[70%] xl:md:w-[96%]"
              : props.w === "90%"
                ? "w-[90%] xl:md:w-[96%]"
                : props.w === "60%"
                  ? "w-[60%] lg:w-[95%]"
                  : "w-[30%]"
            } my-5 mx-auto`}
        >
          <div className="border-0 rounded-[20px]  p-[25px] shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
            <div className="flex justify-between items-center">
              <p className="text-[15px] font-IRANYekanExtra ">{props.title}</p>
              <button onClick={() => props.setShowModal(false)} aria-label={t("aria.close_button")}>
                <Cross />
              </button>
            </div>

            <div>{props.children}</div>

            {primaryLabel ? (
              <div className="flex justify-center">
                <div className={primaryBtnClass}>
                  {actionType === "close" ? null : (
                    <ButtonMain btFunction={props.modalFunction} color={primaryColor} text="15px">
                      {primaryLabel}
                    </ButtonMain>
                  )}
                </div>
                <button
                  onClick={() => props.setShowModal(false)}
                  className="w-[90px] h-[33px] flex justify-center items-center"
                >
                  <p className="font-IRANYekanBold text-[15px]">{t("common.close")}</p>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default MainModal;
