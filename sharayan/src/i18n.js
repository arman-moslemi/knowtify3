
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { detectLangByHost } from "./langByDomain";


import fa_auth from "./locales/fa/auth.json";
import en_auth from "./locales/en/auth.json";
import fa_signup from "./locales/fa/signup.json";
import en_signup from "./locales/en/signup.json";
import en_mainTop from "./locales/en/mainTop.json";
import fa_mainTop from "./locales/fa/mainTop.json"
import fa_mainCenter from "./locales/fa/mainCenter.json";
import en_mainCenter from "./locales/en/mainCenter.json";
import fa_mainBottom1 from "./locales/fa/mainBottom1.json";
import en_mainBottom1 from "./locales/en/mainBottom1.json";
import fa_footer from "./locales/fa/footer.json";
import en_footer from "./locales/en/footer.json";
import fa_navbar from "./locales/fa/navbar.json";
import en_navbar from "./locales/en/navbar.json";
import fa_contact from "./locales/fa/contact-about.json";
import en_contact from "./locales/en/contact-about.json";
import fa_registerTable from "./locales/fa/registerTable.json";
import en_registerTabel from "./locales/en/registerTable.json";
import fa_modal from "./locales/fa/modal.json";
import en_modal from "./locales/en/modal.json";
import fa_userDashboard from "./locales/fa/user-dashboard.json";
import en_userDashboard from "./locales/en/user-dashboard.json";
import fa_projectList from "./locales/fa/dashboard-projectList.json";
import en_projectList from "./locales/en/dahsboard-projectList.json";
import fa_setUpProject from "./locales/fa/setUpProject.json";
import en_setUpProject from "./locales/en/setUpProject.json";
import fa_sideBar from "./locales/fa/sidebar.json";
import en_sideBar from "./locales/en/sidebar.json";
import fa_userSetting from "./locales/fa/userSetting.json";
import en_userSetting from "./locales/en/userSetting.json";
import fa_mention from "./locales/fa/mention.json";
import en_mention from "./locales/en/mention.json";
import fa_analytics from "./locales/fa/analytics.json";
import en_analytics from "./locales/en/analytics.json";
import fa_compare from "./locales/fa/compare.json";
import en_compare from "./locales/en/compare.json";
import fa_chatbot from "./locales/fa/chatbot.json";
import en_chatbot from "./locales/en/chatbot.json";
import fa_projectSetting from "./locales/fa/projectSetting.json";
import en_projectSetting from "./locales/en/projectSetting.json";
import fa_articles from "./locales/fa/articles.json";
import en_articles from "./locales/en/articles.json";
import { defaultLanguage } from "./commons/inFormTypes";
// function getInitialLang() {
//   const q = new URLSearchParams(window.location.search).get("lang");
//   if (q === "fa" || q === "en") return q;
//   return detectLangByHost(window.location.hostname);
// }
function getInitialLang() {
  const q = new URLSearchParams(window.location.search).get("lang");
  if (q === "fa" || q === "en") return q;
  return detectLangByHost(window.location.hostname);
}
const DEFAULT_LANG = process.env.REACT_APP_LANG || "fa";
const initialLng = getInitialLang();

i18n
  .use(initReactI18next)
  .init({
    resources: {
      fa: {
        auth: fa_auth,
        signup: fa_signup,
        mainTop: fa_mainTop,
        mainCenter: fa_mainCenter,
        mainBottom1: fa_mainBottom1,
        footer: fa_footer,
        navbar: fa_navbar,
        contact: fa_contact,
        registerTable: fa_registerTable,
        modal: fa_modal,
        userDashboard: fa_userDashboard,
        dashboardProjectList: fa_projectList,
        setUpProject: fa_setUpProject,
        sideBar: fa_sideBar,
        userSetting: fa_userSetting,
        mention: fa_mention,
        analytics: fa_analytics,
        compare: fa_compare,
        chatbot: fa_chatbot,
        projectSetting: fa_projectSetting,
        articles: fa_articles
      },
      en: {
        auth: en_auth,
        signup: en_signup,
        mainTop: en_mainTop,
        mainCenter: en_mainCenter,
        mainBottom1: en_mainBottom1,
        footer: en_footer,
        navbar: en_navbar,
        contact: en_contact,
        registerTable: en_registerTabel,
        modal: en_modal,
        userDashboard: en_userDashboard,
        dashboardProjectList: en_projectList,
        setUpProject: en_setUpProject,
        sideBar: en_sideBar,
        userSetting: en_userSetting,
        mention: en_mention,
        analytics: en_analytics,
        compare: en_compare,
        chatbot: en_chatbot,
        projectSetting: en_projectSetting,
        articles: en_articles

      },
    },
    lng: defaultLanguage,
    fallbackLng: defaultLanguage,
    ns: ["auth", "signup", "mainTop", "mainCenter", "mainBottom1", "footer", "navbar", "contact", "registerTable", "modal",
      "userDashboard", "dashboardProjectList", "setUpProject", "sideBar",
      "userSetting", "mention", "analytics", "compare", "chatbot",
      "projectSetting"],
    defaultNS: "auth",
    interpolation: { escapeValue: false },
  });



export default i18n;
