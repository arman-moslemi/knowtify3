import { useState } from 'react';
import { FaUsers } from "react-icons/fa";
import {ButtonMain } from "../../../components";


const ContactUsAdmin = (props) => {


    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">متن صفحه تماس با ما</p>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction ><p className="text-[15px] font-IRANYekanExtra">ویرایش</p></ButtonMain>
                    </div>
                    

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    
                </div>

            </div>
            
        </div>
    )
}

export default ContactUsAdmin;