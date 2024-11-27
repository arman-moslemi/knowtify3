import { Outlet } from "react-router-dom";

const LoginLayout = ({ width = "65%" }) => {
  return (
    <>
      <div className="w-full h-screen bg-secondColor py-[100px]">
        <div
          className="bg-white shadow-login-box rounded-2xl p-10 mx-auto"
          style={{ width }} // استفاده از پراپسی برای تعیین عرض
        >
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default LoginLayout;