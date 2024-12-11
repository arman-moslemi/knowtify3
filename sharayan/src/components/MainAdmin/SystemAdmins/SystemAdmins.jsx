import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain, MainModal} from "../../../components";
import { useState } from 'react'



const titleRow = ["نام و نام خانوادگی","نام کاربری","رمز عبور","شماره تماس","آدرس ایمیل","عملیات"];

const list = [
  {
    id: "1",
    name: "ایمان ایمانی",
    username: "a.imani70",
    password: "Ui#423*B",
    mobileNumber: "09120569369",
    email: "info@cokatex.com",
  },
  {
    id: "2",
    name: "ایمان ایمانی",
    username: "a.imani70",
    password: "Yasi@09870",
    mobileNumber: "09120569369",
    email: "info@cokatex.com",
  },  
  ];

const SystemAdmins = () =>{
    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">ادمین‌های سامانه</p>
                    </div>
                    <div className="flex justify-start items-center">
                    <div className="w-[175px] h-[40px] ml-4">
                        <ButtonMain ><p className="text-[15px] font-IRANYekanExtra">+ تعریف ادمین جدید</p></ButtonMain>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain ><p className="text-[15px] font-IRANYekanExtra">گزارش‌گیری</p></ButtonMain>
                    </div>
                    </div>

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain tableName={'admins'} titleRow={titleRow} list={list} chek={true}
                    />
                </div>

            </div>

            
        </div>
    )
}

export default SystemAdmins;