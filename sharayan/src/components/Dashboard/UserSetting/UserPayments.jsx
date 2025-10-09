import { useState } from "react";
import { useTranslation } from "react-i18next";
const UserPayement = ({ props }) => {
    const { t, i18n } = useTranslation("userSetting");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
    const [tableData, setTableData] = useState([
        {
            listNumber: "#1245",
            title: t("payments.samples.renew_bronze_quarterly"),
            date: isFA ? "1403/07/12" : "2024-10-03",
            price: isFA ? `125000${t("payments.currency_suffix")}` : `${t("payments.currency_prefix") || ""}12.50`
        },
        {
            listNumber: "#4567",
            title: t("payments.samples.renew_bronze_quarterly"),
            date: isFA ? "1403/07/12" : "2024-10-03",
            price: isFA ? `125000${t("payments.currency_suffix")}` : `${t("payments.currency_prefix") || ""}12.50`
        },

    ]);



    return (
        <>

            <div className=" w-[96%] my-[20px] rounded-lg border border-[#f1f1f3]" >
                <div className="overflow-auto">
                    <table className=" overflow-auto  w-full ">


                        <tr className="w-full">
                            <th className={` border-b border-dashed border-[#f1f1f3] px-4 py-[20px] ${isFA ? "text-right" : "text-left"}  text-base font-IRANYekanExtra text-secondColor`}>{t('payments.headers.invoice')}</th>
                            <th className={` border-b border-dashed border-[#f1f1f3] px-4 py-[20px] ${isFA ? "text-right" : "text-left"}  text-base font-IRANYekanExtra text-secondColor`}>{t('payments.headers.title')}</th>
                            <th className={` border-b border-dashed border-[#f1f1f3] px-4 py-[20px] ${isFA ? "text-right" : "text-left"}  text-base font-IRANYekanExtra text-secondColor`}>{t('payments.headers.date')}</th>
                            <th className={` border-b border-dashed border-[#f1f1f3] px-4 py-[20px] ${isFA ? "text-right" : "text-left"}  text-base font-IRANYekanExtra text-secondColor`}>{t('payments.headers.amount')}</th>
                        </tr>



                        {tableData.map((row, index) => (
                            <tr
                                key={index}
                                className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                    } last:border-b-0 border-b border-dashed border-[#f1f1f3] w-full`}
                            >
                                <td className={` px-4 py-[20px] ${isFA ? "font-IRANYekanMedium text-right" : "font-EnglishFont text-left"}  text-sm`}>
                                    {row.listNumber}
                                </td>
                                <td className={` px-4 py-[20px] ${isFA ? "font-IRANYekanMedium text-right" : "font-EnglishFont text-left"}  text-sm`}>
                                    {row.title}
                                </td>
                                <td className={` px-4 py-[20px] ${isFA ? "font-IRANYekanMedium text-right" : "font-EnglishFont text-left"}  text-sm`}>
                                    {row.date}
                                </td>
                                <td className={` px-4 py-[20px] ${isFA ? "font-IRANYekanMedium text-right" : "font-EnglishFont text-left"}  text-sm`}>
                                    {row.price}
                                </td>
                            </tr>
                        ))}

                    </table>
                </div>
            </div>

        </>
    )
}

export default UserPayement;