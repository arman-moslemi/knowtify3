
import { FaCog } from "react-icons/fa";
import { useState } from "react";
import UserDetail from "./UserDetail";
import UserPayment from "./UserPayments";

const SecuritySettings = () => <div>این بخش مربوط به تنظیمات امنیتی است.</div>;
const Messages = () => <div>این بخش مربوط به پیام‌ها است.</div>;
const UserSettingTabs = () =>{
    const [activeTab, setActiveTab] = useState(0); // حالت برای تب فعال
    
    const tabs = [
        { id: 0, label: "اطلاعات حساب کاربری", component: <UserDetail /> },
        { id: 1, label: "تاریخچه پرداخت ها", component: <UserPayment /> },
        { id: 2, label: "اشتراک", component: <Messages /> },
    ];

    return(
        <>
         <div className="bg-white rounded-xl pb-10">
         <div
                className="flex items-center  p-[20px] border-b border-dashed border-filterGray">
                <FaCog fill="#2e3f59" fontSize={25}/>
                
                    <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                    حساب کاربری
                       
                    </span>
                
            </div>

            <div className="flex border-b  border-filterGray mt-5 justify-center">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`text-center py-[10px] text-[14px] px-[20px] font-IRANYekanBold ${
                            activeTab === tab.id
                                ? "text-white   bg-secondColor rounded-tl-lg rounded-tr-lg mx-1 border-b-0"
                                : "text-textGray border border-borderGray rounded-tr-lg rounded-tl-lg mx-1 border-b-0"
                        }`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="p-5 pt-10">{tabs[activeTab].component}</div>

         
         </div>
       
        </>
    )
}

export default UserSettingTabs;