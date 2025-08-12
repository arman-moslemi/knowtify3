import { useState } from "react";
import { Outlet,useLocation } from "react-router-dom";
import { Sidebar, DashbaordNavbar } from "../components/Dashboard";
import ScrollToTop from "../components/General/ScrollToTop";
const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
const location = useLocation();
const shouldHideSibebar = location.pathname.includes('projects');
  return (
    <>
    <ScrollToTop/>
      {/* Navbar */}
      <div className="relative z-10">
        <DashbaordNavbar onMenuClick={toggleSidebar} />
      </div>

      {/* Layout */}
      <div
        className="relative xl:hidden min-h-screen h-full bg-[#f1f1f3] grid"
        style={{
          gridTemplateColumns: `${!shouldHideSibebar && isSidebarOpen ? "280px" : "100px"} 1fr`, // دو ستون: اول سایدبار، دوم محتوا
        }}
      >
        {/* Sidebar */}
       {!shouldHideSibebar && (
         <div
         className="bg-secondColor h-full fixed top-0 right-0 z-20"
         style={{
           width: isSidebarOpen ? "280px" : "100px",
           backgroundColor: "#2C3E50",
         }}
       >
         <Sidebar sideBarOpen={isSidebarOpen} />
       </div>
       )}

        {/* Main Content */}
        <div className="bg-[#f1f1f3] h-full col-start-2 py-5">
        
          <Outlet />
        </div>
      </div>
      <div
        className="relative hidden h-screen bg-[#f1f1f3] xl:grid"
        
      >
        {/* Sidebar */}
        {!shouldHideSibebar && (
          <div
          className="bg-secondColor xl:hidden h-full fixed top-0 right-0 z-20"
          
        >
          <Sidebar sideBarOpen={isSidebarOpen} />
        </div>
        )}

        {/* Main Content */}
        <div className="bg-[#f1f1f3] h-full w-full  py-5">
        
          <Outlet />
        </div>
      </div>
      
    </>
  );
};

export default DashboardLayout;

//yasaman