// App.jsx
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./i18n";

export default function App({ children }) {
  const { i18n } = useTranslation();
  useEffect(() => {
    const lng = i18n.language || "fa";
    document.documentElement.lang = lng;
    document.documentElement.dir  = lng === "fa" ? "rtl" : "ltr";
  }, [i18n.language]);

  return <>{children}</>;
}
