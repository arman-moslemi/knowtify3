import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain} from "../../../components";


const titleRow = ["نوع اشتراک","تاریخ آخرین تغییر","تعداد کاربران","عملیات"];

const list = [
  {
    id: "1",
    subscriptionType: "برنزی",
    lastModifiedDate: "1403/07/25",
    numberOfUsers: "12",
  },
  {
    id: "2",
    subscriptionType: "نقره ای",
    lastModifiedDate: "1403/07/25",
    numberOfUsers: "123",
  },
  {
    id: "3",
    subscriptionType: "طلایی",
    lastModifiedDate: "1403/11/12",
    numberOfUsers: "123",
  },
  {
    id: "4",
    subscriptionType: "الماسی",
    lastModifiedDate: "1403/11/12",
    numberOfUsers: "44",
  },
  {
    id: "5",
    subscriptionType: "ویژه",
    lastModifiedDate: "1403/11/12",
    numberOfUsers: "57",
  },
  
  ];

const SubscriptionsMain = (props) => {
    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">اشتراک ها</p>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction={Function} ><p className="text-[15px] font-IRANYekanExtra">گزارش‌گیری</p></ButtonMain>
                    </div>
                    

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain tableName={'subscriptions'} titleRow={titleRow} list={list} chek={true} />
                </div>

            </div>

        </div>
    )
}

export default SubscriptionsMain;