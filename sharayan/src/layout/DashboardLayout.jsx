import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar, DashbaordNavbar } from "../components/Dashboard";
import ScrollToTop from "../components/General/ScrollToTop";
import { useTranslation } from "react-i18next";

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen((v) => !v);

  const location = useLocation();
  const shouldHideSibebar = location.pathname.includes("projects");

  // i18n → RTL/LTR
  const { i18n } = useTranslation();
  const isFA = (i18n.language || "fa").startsWith("fa");
const dir = isFA ? "rtl" : "ltr";
const sidebarWidth = isSidebarOpen ? 280 : 100;
const contentPaddingStyle = shouldHideSibebar
  ? {}
  : (isFA ? { paddingRight: `${sidebarWidth}px` } : { paddingLeft: `${sidebarWidth}px` });
const sidebarSideClass = isFA ? "right-0" : "left-0";



  return (
    <>
      <ScrollToTop />

      {/* Navbar */}
      <div className="relative z-10" dir={dir}>
        <DashbaordNavbar onMenuClick={toggleSidebar} />
      </div>

      {/* Desktop ≥ xl */}
      <div
  dir={dir}
  className="relative xl:hidden min-h-screen h-full bg-[#f1f1f3] grid"
  style={{ gridTemplateColumns: "1fr" }}
>
        {/* Sidebar (ثابت) */}
        {!shouldHideSibebar && (
    <div
      className={`bg-secondColor h-full fixed top-0 ${sidebarSideClass} z-20`}
      style={{ width: `${sidebarWidth}px`, backgroundColor: "#2C3E50" }}
    >
      <Sidebar sideBarOpen={isSidebarOpen} />
    </div>
  )}

  <div className="bg-[#f1f1f3] h-full py-5" style={contentPaddingStyle}>
    <Outlet />
  </div>
      </div>

      {/* Mobile/Tablet < xl */}
      <div dir={dir} className="relative hidden h-screen bg-[#f1f1f3] xl:grid">
        {/* Sidebar (ثابت) */}
        {!shouldHideSibebar && (
          <div
            className={`bg-secondColor xl:hidden h-full fixed top-0 ${sidebarSideClass} z-20`}
            style={{
              width: `${sidebarWidth}px`,
              backgroundColor: "#2C3E50",
            }}
          >
            <Sidebar sideBarOpen={isSidebarOpen} />
          </div>
        )}

        {/* Main Content */}
        <div className="bg-[#f1f1f3] h-full w-full py-5">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
