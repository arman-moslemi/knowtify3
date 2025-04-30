import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain, MainModal, SystemAdminsCreateOrEditModal, SystemAdminsManagementModal} from "../../../components";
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

    const [showManagementModal, setShowManagementModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showWarningModal, setShowWarningModal] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);

    const managementModalFunction = () => {
        setShowManagementModal(false);
      }
    const editModalFunction = () => {
        setShowEditModal(false);
      }
    const deleteModalFunction = () => {
        setShowDeleteModal(false);
      }
    const warningModalFunction = () => {
        setShowWarningModal(false);
      }
    const createModalFunction = () => {
        setShowCreateModal(false);
      }


    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex h800:flex-col h800:items-start justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center h800:mb-2">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">ادمین‌های سامانه</p>
                    </div>
                    <div className="flex h800:flex-wrap justify-start items-center">
                    <div className="w-[175px] h800:mb-2 h-[40px] ml-4">
                        <ButtonMain btFunction={()=>setShowCreateModal(true)} ><p className="text-[15px] font-IRANYekanExtra">+ تعریف ادمین جدید</p></ButtonMain>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction={()=>setShowWarningModal(true)} ><p className="text-[15px] font-IRANYekanExtra">گزارش‌گیری</p></ButtonMain>
                    </div>
                    </div>

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain tableName={'admins'} titleRow={titleRow} list={list} chek={true}
                    setShowManagementModal={setShowManagementModal} setShowEditModal={setShowEditModal} setShowDeleteModal={setShowDeleteModal}/>
                </div>

            </div>

            {showManagementModal ? <MainModal w={'40%'} title={'مدیریت دسترسی ادمین'} buttonName={'ذخیره'} setShowModal={setShowManagementModal} modalFunction={managementModalFunction}><SystemAdminsManagementModal/></MainModal> : null} 
            {showEditModal ? <MainModal w={'40%'} title={'ویرایش ادمین'} buttonName={'ویرایش'} setShowModal={setShowEditModal} modalFunction={editModalFunction} ><SystemAdminsCreateOrEditModal/></MainModal> : null}
            {showDeleteModal ? <MainModal w={'22%'} title={'حذف ادمین'} buttonName={'حذف'} setShowModal={setShowDeleteModal} modalFunction={deleteModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">آیا از حذف ادمین انتخاب شده مطمئن هستید؟</p></div></MainModal> : null}
            {showWarningModal ? <MainModal w={'22%'} title={'هشدار'} setShowModal={setShowWarningModal} modalFunction={warningModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">ابتدا حداقل یک ادمین را انتخاب کنید</p></div></MainModal> : null}
            {showCreateModal ? <MainModal w={'40%'} title={'تعریف ادمین'} buttonName={'ایجاد'} setShowModal={setShowCreateModal} modalFunction={createModalFunction} ><SystemAdminsCreateOrEditModal/></MainModal> : null}

        </div>
    )
}

export default SystemAdmins;