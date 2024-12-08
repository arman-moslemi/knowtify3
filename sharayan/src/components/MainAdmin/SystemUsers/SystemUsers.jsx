import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain} from "../../../components";
import { useState } from 'react'
import {  Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import SelectBoxIcon from '../../../assets/icon/User/SelectBoxIcon'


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

const SystemUsers = () =>{

    const [selectedSubscriptionType, setSelectedSubscriptionType] = useState("")
    const [selectedRemainingSubscriptionTime, setSelectedRemainingSubscriptionTime] = useState("")

    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">کاربران سامانه</p>
                    </div>
                    <div className="flex items-center">
                        <p className="font-IRANYekanBold text-[13px] ml-3">مرتب سازی بر اساس :</p>
                        <div className="ml-[10px]">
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
                        <div className="ml-3">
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
                        <div className="w-[107px] h-[40px]">
                        <ButtonMain><p className="text-[15px] font-IRANYekanExtra">پشتیبان گیری</p></ButtonMain>
                        </div>

                    </div>

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain titleRow={titleRow} chek={true}/>
                </div>

            </div>
        </div>
    )
}

export default SystemUsers;