import { useState } from 'react';
import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain, MainModal, DetailSubscriptionEditModal} from "../../../components";


const titleRow = ["نام و نام خانوادگی","تاریخ خرید اشتراک","بازه اشتراک","مدت زمان باقی مانده","عملیات"];

const list = [
  {
    id: "1",
    name: "ایمان ایمانی",
    subscriptionPurchaseDate: "1403/07/12",
    SubscriptionPeriod: "سه ماهه",
    remainingTime: "12 روز",
  },
  {
    id: "2",
    name: "ایمان ایمانی",
    subscriptionPurchaseDate: "1403/07/12",
    SubscriptionPeriod: "سه ماهه",
    remainingTime: "12 روز",
  },
  {
    id: "3",
    name: "ایمان ایمانی",
    subscriptionPurchaseDate: "1403/07/12",
    SubscriptionPeriod: "سه ماهه",
    remainingTime: "12 روز",
  },
  
  ];

const DetailSubscription = (props) => {

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showWarningModal, setShowWarningModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);

    const deleteModalFunction = () => {
      setShowDeleteModal(false);
    }
    const warningModalFunction = () => {
      setShowWarningModal(false);
    }
    const editModalFunction = () => {
      setShowEditModal(false);
    }



    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">کاربران اشتراک {props.title}</p>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction={()=>setShowWarningModal(true)} ><p className="text-[15px] font-IRANYekanExtra">گزارش‌گیری</p></ButtonMain>
                    </div>
                    

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain tableName={'subscriptionsDetail'} titleRow={titleRow} list={list} chek={true} 
                    setShowDeleteModal={setShowDeleteModal} setShowEditModal={setShowEditModal} />
                </div>

            </div>
            {showDeleteModal ? <MainModal title={'حذف اشتراک کاربر'} buttonName={'حذف'} setShowModal={setShowDeleteModal} modalFunction={deleteModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">آیا از حذف اشتراک کاربر انتخاب شده مطمئن هستید؟</p></div></MainModal> : null}
            {showWarningModal ? <MainModal title={'هشدار'} setShowModal={setShowWarningModal} modalFunction={warningModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">ابتدا حداقل یک کاربر را انتخاب کنید</p></div></MainModal> : null}
            {showEditModal ? <MainModal w={'40%'} title={'ویرایش اشتراک کاربر'} buttonName={'ویرایش'} setShowModal={setShowEditModal} modalFunction={editModalFunction} ><DetailSubscriptionEditModal/></MainModal> : null}
        </div>
    )
}

export default DetailSubscription;