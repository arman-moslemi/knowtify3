import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain} from "../../../components";

const titleRow = ["نام کاربری ادمین","تاریخ","ساعت","عملیات انجام شده"];

const list = [
  {
    id: "1",
    username: "a.imani",
    date: "1403/07/12",
    time: "12:53",
    action: "تخصیص اشتراک برنزی - به کاربر با نام ایمان ایمانی (لاگ سرویس)",
  },
  {
    id: "2",
    username: "a.imani",
    date: "1403/07/12",
    time: "12:53",
    action: "ویرایش اطلاعات کاربر - کاربر با نام ایمان مدائنی",
  },
  ];

const AdminReport = (props) => {

    const Function = () => {
        return(null);
      }

    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">گزارش عملکرد ادمین ها</p>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction={Function} ><p className="text-[15px] font-IRANYekanExtra">دانلود</p></ButtonMain>
                    </div>
                    

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain tableName={'adminReport'} titleRow={titleRow} list={list} chek={false} />
                </div>

            </div>

        </div>
    )
}

export default AdminReport;