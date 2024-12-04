import { useState } from "react";
import { Outlet } from "react-router-dom";
import { MainAdminSidebar, MainAdminNavbar } from "../components";

const MainAdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {/* Navbar */}
      <div className="relative z-10">
        <MainAdminNavbar onMenuClick={toggleSidebar} />
      </div>

      {/* Layout */}
      <div
        className="relative h-screen bg-[#f1f1f3] grid"
        style={{
          gridTemplateColumns: `${isSidebarOpen ? "280px" : "100px"} 1fr`, // دو ستون: اول سایدبار، دوم محتوا
        }}
      >
        {/* Sidebar */}
        <div
          className="bg-secondColor h-full fixed top-0 right-0 z-20"
          style={{
            width: isSidebarOpen ? "280px" : "100px",
            backgroundColor: "#395953",
          }}
        >
          <MainAdminSidebar sideBarOpen={isSidebarOpen} />
        </div>

        {/* Main Content */}
        <div className="bg-[#f1f1f3] h-full col-start-2 py-5">
        
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default MainAdminLayout;