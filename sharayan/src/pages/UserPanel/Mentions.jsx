import { useState } from "react";
import { Filter } from "../../components/Dashboard";
import { AllMentions } from "../../components";
import {useLocation, Link} from "react-router-dom";

const Mentions = () => {
  const [filterOpen, setFilterOpen] = useState(true); // وضعیت برای باز و بسته کردن فیلتر
  const {state} = useLocation(); // دریافت مسیر فعلی
  console.log(555)
  console.log(state)
  // تابع برای تغییر وضعیت filterOpen
  const toggleFilter = () => {
    setFilterOpen((prev) => !prev);
  };

  return (
    <>
    <div
      className={`px-[20px] md:px-3 mt-4 grid ${filterOpen ? "grid-cols-7" : "grid-cols-12"} gap-4 b1115:flex b1115:flex-col-reverse`} // تنظیم گرید
    >
        
      <div
        className={`  transition-all duration-300   ${
          filterOpen ? "col-span-5" : "col-span-11"
        }`}
      >
<div className="bg-lightYellow  border-r-[5px] mb-4 border-mainColor rounded-xl w-full p-[5px] h-[50px] flex items-center">
<p className="font-IRANYekanBold text-[14px] text-mainColor">
 دستیار هوشمند ما اینجاست تا خلاصه پیام‌ها را راحت و سریع به شما نمایش بدهد.اگر سوال داشتید می‌توانید از دستیار هوشمند خود بپرسید!
</p>
</div>
        <div className="bg-white rounded-xl p-[20px]">
        
      <AllMentions />
        </div>
      


      </div>
      <div
        className={` bg-white rounded-xl transition-all duration-300 ${
          filterOpen ? "col-span-2" : "col-span-1"
        }`}
      >
        {/* فیلتر */}
        <Filter onToggleFilter={toggleFilter} />
      </div>
    </div>
    
    </>
  );
};

export default Mentions;
