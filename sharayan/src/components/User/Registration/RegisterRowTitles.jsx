import { useTranslation } from "react-i18next";
import { RegisterRowTitle } from "../../../components";

const RegisterRowTitles = () => {
  const { t } = useTranslation("registerTable");
  

  return (
    <div>
      <div><RegisterRowTitle>{t("rows.topics")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.keywords_per_topic")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.messages_per_topic")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.monthly_reports")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.refresh_rate")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.chatbot_daily")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.numeric_report")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.smart_analysis")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.filter_platform")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.filter_date")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.filter_sentiment")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.sentiment_analysis")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.hashtag_analysis")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.word_cloud")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.competitor_compare")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.similar_opinions")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.smart_survey")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.influencer_analysis")}</RegisterRowTitle></div>
      <div><RegisterRowTitle>{t("rows.report_customization")}</RegisterRowTitle></div>
    </div>
  );
};

export default RegisterRowTitles;
