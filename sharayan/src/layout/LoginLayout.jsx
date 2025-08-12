import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import ScrollToTop from "../components/General/ScrollToTop";


const LoginLayout = () => {

  // useEffect(() => {
          
  //             if (window.innerWidth < 1280 && window.innerWidth > 940) {
  //                 width = "45%";
  //             } else {
  //                 if (window.innerWidth <= 940) {
  //                   width = "45%";
  //                 }
  //                 else {
  //                   width = "45%";
  //                 }
  //             }
  //         ;},(width))

  return (
    <>
    <ScrollToTop/>
      <div className="w-full h-screen bg-secondColor py-[100px] xs:px-[10px]">
        <div
          className="bg-white w-[65%] xl:w-[45%] xl:h800:w-[75%] xl:h800:xs:w-[100%] mb-20 shadow-login-box rounded-2xl p-10 xs:p-4 mx-auto xs:mx-0 "
          // style={{ width }} // استفاده از پراپسی برای تعیین عرض
        >
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default LoginLayout;