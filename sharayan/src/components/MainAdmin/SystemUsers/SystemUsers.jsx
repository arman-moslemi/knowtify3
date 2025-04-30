import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain} from "../../../components";
import { useState } from 'react'
import {  Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import SelectBoxIcon from '../../../assets/icon/User/SelectBoxIcon'
import {MainModal, SystemUsersEditModal} from '../../../components'




const subscriptionType = [
    {
      id: 1,
      name: 'برنزی',
      },
    {
      id: 2,
      name: 'نقره ای',
     },
    {
      id: 3,
      name: 'طلایی',
      },
    {
      id: 4,
      name: 'الماسی',
      },
    {
      id: 5,
      name: 'ویژه',
    },
]
const remainingSubscriptionTime = [
    {
      id: 1,
      name: '25',
      },
    {
      id: 2,
      name: '50',
     },
    {
      id: 3,
      name: '100',
      },
    {
      id: 4,
      name: '200',
      },
]

const titleRow = ["نام و نام خانوادگی","نام شرکت","اشتراک-زمان باقی مانده","شماره تماس","آدرس ایمیل","عملیات"];

const list = [
  {
    id: "1",
    name: "ایمان ایمانی",
    companyName: "توسعه هوشمند ورنا ایرانیان",
    timeRemaining: "برنزی - 12 روز",
    mobileNumber: "09120569369",
    email: "info@cokatex.com",
  },
  {
    id: "2",
    name: "ایمان ایمانی",
    companyName: "توسعه هوشمند ورنا ایرانیان",
    timeRemaining: "برنزی - 12 روز",
    mobileNumber: "09120569369",
    email: "info@cokatex.com",
  },  
  ];
  

const SystemUsers = () =>{

    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showWarningModal, setShowWarningModal] = useState(false);
    const [selectedSubscriptionType, setSelectedSubscriptionType] = useState("")
    const [selectedRemainingSubscriptionTime, setSelectedRemainingSubscriptionTime] = useState("")

    const detailModalFunction = () => {
      setShowDetailModal(false);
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

    return(
        <div className="px-5 ">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex h800:flex-col h800:items-start justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center h800:mb-2">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">کاربران سامانه</p>
                    </div>
                    <div className="flex items-center h800:flex-wrap">
                        <p className="font-IRANYekanBold mb-2 text-[13px] ml-3">مرتب سازی بر اساس :</p>
                        <div className="ml-[10px] mb-2">
                        <Listbox value={selectedSubscriptionType} onChange={setSelectedSubscriptionType}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[100px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedSubscriptionType.name ?
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedSubscriptionType.name}</span>
                    
                    : 
                    <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">نوع اشتراک</span>
                    }    
                            
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                            <SelectBoxIcon aria-hidden="true"/>
                        </span>
                    </ListboxButton>

                    <ListboxOptions
          transition
          className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white  text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
        >
          {subscriptionType.map((item) => (
            <ListboxOption
              key={item.id}
              value={item}
              className="group relative cursor-default select-none py-1 px-3 text-gray-900 border-b-[1px] border-black/5 text-[12px] data-[focus]:bg-bgGray"
            >
              <div className="flex items-center">
                <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] group-data-[selected]:font-IRANYekanBold">
                  {item.name}
                </span>
              </div>
            </ListboxOption>
          ))}
                    </ListboxOptions>
                    </div>
                        </Listbox>
                        </div>
                        <div className="ml-3 mb-2">
                        <Listbox value={selectedRemainingSubscriptionTime} onChange={setSelectedRemainingSubscriptionTime}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[180px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedRemainingSubscriptionTime.name ?
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedRemainingSubscriptionTime.name}</span>
                    
                    : 
                    <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">مدت زمان باقی‌مانده اشتراک</span>
                    }    
                            
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                            <SelectBoxIcon aria-hidden="true"/>
                        </span>
                    </ListboxButton>

                    <ListboxOptions
          transition
          className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white  text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
        >
          {remainingSubscriptionTime.map((item) => (
            <ListboxOption
              key={item.id}
              value={item}
              className="group relative cursor-default select-none py-1 px-3 text-gray-900 border-b-[1px] border-black/5 text-[12px] data-[focus]:bg-bgGray"
            >
              <div className="flex items-center">
                <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] group-data-[selected]:font-IRANYekanBold">
                  {item.name}
                </span>
              </div>
            </ListboxOption>
          ))}
                    </ListboxOptions>
                    </div>
                        </Listbox>
                        </div>
                        <div className="w-[107px] h-[40px] h800:h-[30px] mb-2">
                        <ButtonMain btFunction={()=>setShowWarningModal(true)}><p className="text-[15px] h800:text-[13px] font-IRANYekanExtra">پشتیبان گیری</p></ButtonMain>
                        </div>

                    </div>

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain tableName={'users'} titleRow={titleRow} list={list} chek={true}
                    setShowDetailModal={setShowDetailModal} setShowEditModal={setShowEditModal} setShowDeleteModal={setShowDeleteModal}/>
                </div>

            </div>

            {showDetailModal ? <MainModal w={'22%'} title={'x'} buttonName={'x'} setShowModal={setShowDetailModal} modalFunction={detailModalFunction}><p>slm</p></MainModal> : null} 
            {showEditModal ? <MainModal w={'40%'} title={'ویرایش کاربر'} buttonName={'ویرایش'} setShowModal={setShowEditModal} modalFunction={editModalFunction} ><SystemUsersEditModal/></MainModal> : null}
            {showDeleteModal ? <MainModal w={'22%'}  title={'حذف کاربر'} buttonName={'حذف'} setShowModal={setShowDeleteModal} modalFunction={deleteModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">آیا از حذف کاربر انتخاب شده مطمئن هستید؟</p></div></MainModal> : null}
            {showWarningModal ? <MainModal w={'22%'} title={'هشدار'} setShowModal={setShowWarningModal} modalFunction={warningModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">ابتدا حداقل یک کاربر را انتخاب کنید</p></div></MainModal> : null}
        </div>
    )
}

export default SystemUsers;