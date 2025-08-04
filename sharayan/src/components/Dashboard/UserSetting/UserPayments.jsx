import { useState } from "react";
const UserPayement = ({props}) =>{
  
    const [tableData,setTableData] = useState ([
        { listNumber: "#1245",
        title: "تمدید اشتراک برنزی - سه ماهه",
        date: "1403/07/12",
        price:"125000 تومان"
      
        },
        { listNumber: "#4567",
        title: "تمدید اشتراک برنزی - سه ماهه",
        date: "1403/07/12",
        price:"125000 تومان"
      
        },
        
    ]);
   
    

    return(
        <>
     
        <div className=" w-[96%] my-[20px] rounded-lg border border-[#f1f1f3]" >
            <div className="overflow-x-auto">
            <table className=" min-w-[700px] w-full ">
                
                
                    <tr className="w-full">
                        <th className=" border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">شماره فاکتور</th>
                        <th className=" border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">عنوان</th>
                        <th className=" border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">تاریخ پرداخت</th>
                        <th className=" border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">مبلغ پرداخت شده</th>
                    </tr>
                
           
                
                    {tableData.map((row, index) => (
                        <tr
                            key={index}
                            className={`${
                                index % 2 === 0 ? "bg-white" : "bg-gray-50"
                            } last:border-b-0 border-b border-dashed border-[#f1f1f3] w-full`}
                        >
                            <td className=" px-4 py-[20px]  text-right text-sm font-IRANYekanMedium">
                                {row.listNumber}
                            </td>
                            <td className=" px-4 py-[20px]  text-right text-sm font-IRANYekanMedium">
                                {row.title}
                            </td>
                            <td className=" px-4 py-[20px]  text-center text-sm font-IRANYekanMedium">
                                {row.date}
                            </td>
                            <td className=" px-4 py-[20px]  text-center text-sm font-IRANYekanMedium">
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