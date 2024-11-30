import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar, DashbaordNavbar } from "../components/Dashboard";

const DashboardLayout = () => {
  // State برای مدیریت وضعیت سایدبار (باز و بسته)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // تابع برای تغییر وضعیت سایدبار
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen); // تغییر وضعیت
  };

  return (
    <>
      {/* Navbar */}
      <div className="relative z-10">
        <DashbaordNavbar onMenuClick={toggleSidebar} />
      </div>

      {/* Layout */}
      <div className="relative h-screen bg-[#f1f1f3]">
        {/* Sidebar */}
        <div
          className={`fixed top-0 right-0 h-full transition-all duration-300 ease-in-out ${
            isSidebarOpen ? "w-[280px]" : "w-[100px]"
          } bg-secondColor z-20`}
          style={{ backgroundColor: "#2C3E50" }}
        >
          <Sidebar sideBarOpen={isSidebarOpen}/>
        </div>

        {/* Main Content */}
        <div
          className={`ml-[${isSidebarOpen ? "80%" : "10%"}] h-full bg-[#f1f1f3]`}
        >
          <div className="p-4">ستون ۲</div>
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
