
import { FaCog } from "react-icons/fa";
import { useState } from "react";
import UserDetail from "./UserDetail";
import UserPayment from "./UserPayments";
import UserSubscription from "./UserSubscription";
import { useTranslation } from "react-i18next";
const UserSettingTabs = () => {
    const [activeTab, setActiveTab] = useState(0); // حالت برای تب فعال
    const { t, i18n } = useTranslation("userSetting");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
    const tabs = [
        { id: 0, label: t('tabs.account_info'), component: <UserDetail /> },
        { id: 1, label: t('tabs.payment_history'), component: <UserPayment /> },
        { id: 2, label: t('tabs.subscription'), component: <UserSubscription /> },
    ];

    return (
        <>
            <div dir={dir} className="bg-white rounded-xl pb-10">
                <div
                    className={`flex items-center  p-[20px] border-b border-dashed border-filterGray`}>
                    <FaCog fill="#2e3f59" fontSize={25} />

                    <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"}`}>
                        {t('tabs.account_info')}

                    </span>

                </div>

                <div className="flex border-b  border-filterGray mt-5 justify-center">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`text-center py-[10px] text-[14px] xs:text-[12px] px-[20px] font-IRANYekanBold ${activeTab === tab.id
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