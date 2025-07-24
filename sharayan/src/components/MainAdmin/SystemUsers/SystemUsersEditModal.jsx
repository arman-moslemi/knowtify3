import {InputWithIcon} from "../../../components"
import { useState } from 'react'
import {  Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import SelectBoxIcon from '../../../assets/icon/User/SelectBoxIcon'
import { useDispatch } from "react-redux"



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


const SystemUsersEditModal = ({initialValues,setInitialValues}) => {




    return(
        <div className="pt-[24px] pb-[30px] flex flex-wrap">
            <div className="w-[49%] c550:w-[100%] c550:ml-0 ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">نام و نام خانوادگی</p>
                <InputWithIcon value={initialValues.fullName} onChange={(e)=>setInitialValues({...initialValues,fullName:e.target.value})} />
            </div>
            <div className="w-[49%] c550:w-[100%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">نام شرکت</p>
                <InputWithIcon value={initialValues.company} onChange={(e)=>setInitialValues({...initialValues,company:e.target.value})} />
            </div>
            {/* <div className="w-[49%] c550:w-[100%] c550:ml-0 ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">نوع اشتراک</p>
                <Listbox value={selectedSubscriptionType} onChange={setSelectedSubscriptionType}>
                    
                    <div className="relative">
                    <ListboxButton className="relative w-[100%] h-[40px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-inputBorder  sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedSubscriptionType.name ?
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[15px]">{selectedSubscriptionType.name}</span>
                    
                    : 
                    <span className="ml-3 block truncate font-IRANYekanMedium text-[15px] text-navbarGray">برنزی</span>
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
              className="group relative cursor-default select-none py-[10px] px-3 text-gray-900 border-b-[1px] border-black/5 text-[12px] data-[focus]:bg-bgGray"
            >
              <div className="flex items-center">
                <span className="ml-3 block truncate font-IRANYekanMedium text-[15px] text-darkGray group-data-[selected]:font-IRANYekanBold">
                  {item.name}
                </span>
              </div>
            </ListboxOption>
          ))}
                    </ListboxOptions>
                    </div>
                </Listbox>
            </div>
            <div className="w-[49%] c550:w-[100%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">مدت زمان باقی‌مانده از اشتراک</p>
                <InputWithIcon placeholder={"12 روز"}/>
            </div> */}
            <div className="w-[49%] c550:w-[100%] c550:ml-0 ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">شماره تماس</p>
                <InputWithIcon value={initialValues.phoneNumber} onChange={(e)=>setInitialValues({...initialValues,phoneNumber:e.target.value})}/>
            </div>
            <div className="w-[49%] c550:w-[100%]  mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">آدرس ایمیل</p>
                <InputWithIcon value={initialValues.email} onChange={(e)=>setInitialValues({...initialValues,email:e.target.value})}/>
            </div>
            
        </div>
    )
}

export default SystemUsersEditModal;