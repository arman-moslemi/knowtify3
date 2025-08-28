import { useState } from 'react'
import {  Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'

import SelectBoxIcon from '../../../assets/icon/User/SelectBoxIcon'

const numberOfContents = [
    {
      id: 1,
      name: '10000',
      },
    {
      id: 2,
      name: '20000',
     },
    {
      id: 3,
      name: '30000',
      },
    {
      id: 4,
      name: '60000',
      },
]
const numberOfReports = [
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
const numberOfKeywords = [
    {
      id: 1,
      name: '10',
      },
    {
      id: 2,
      name: '30',
     },
    {
      id: 3,
      name: '60',
      },
    {
      id: 4,
      name: '100',
      },
]
const numberOfTopics = [
    {
      id: 1,
      name: '5',
      },
    {
      id: 2,
      name: '10',
     },
    {
      id: 3,
      name: '15',
      },
    {
      id: 4,
      name: '20',
      },
]
const updateTime = [
    {
      id: 1,
      name: 'هر 3 ساعت',
      },
    {
      id: 2,
      name: 'هر 2 ساعت',
     },
    {
      id: 3,
      name: 'هر 1 ساعت',
      },
    {
      id: 4,
      name: 'لحظه ای',
      },
]
  

const RegisterRowSpecialOrder = (props) => {

   const [selectedNumberOfContents, setSelectedNumberOfContents] = useState("")
   const [selectedNumberOfReports, setSelectedNumberOfReports] = useState("")
   const [selectedNumberOfKeywords, setSelectedNumberOfKeywords] = useState("")
   const [selectedNumberOfTopics, setSelectedNumberOfTopics] = useState("")
   const [selectedUpdateTime, setSelectedUpdateTime] = useState("")
    
    return(
        <div className="w-full h-[1190px] rounded-[10px] bg-white shadow-row flex flex-col items-center">
            <div className=" w-[154px] xs:w-[110px] relative h-[89px] rounded-[10px] flex justify-center items-center -mt-[18px] bg-gradient-to-l from-speciale to-specials ">
                <p className="text-[30px] xs:text-[20px] font-IRANYekanExtra text-white">ویژه</p>
                <div className=" w-4 h-4 bg-transparent right-0 -mb-[40.5px] shadow-4xl  absolute rounded-br-[12px]"></div>
                <div className=" w-4 h-4 bg-transparent left-0 -mb-[40.5px] shadow-4xl2  absolute rounded-bl-[12px]"></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 right-0 -skew-y-12 "></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 left-0 skew-y-12 "></div>
            </div>
            <div className="w-full">
                <div className="h-[70px] w-full mt-[12px] flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <Listbox value={selectedNumberOfContents} onChange={setSelectedNumberOfContents}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedNumberOfContents.name ?
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedNumberOfContents.name}</span>
                    
                    : 
                    <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">انتخاب کنید</span>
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
          {numberOfContents.map((item) => (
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
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <Listbox value={selectedNumberOfReports} onChange={setSelectedNumberOfReports}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedNumberOfReports.name ?
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedNumberOfReports.name}</span>
                    
                    : 
                    <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">انتخاب کنید</span>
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
          {numberOfReports.map((item) => (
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
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <Listbox value={selectedNumberOfKeywords} onChange={setSelectedNumberOfKeywords}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedNumberOfKeywords.name ?
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedNumberOfKeywords.name}</span>
                    
                    : 
                    <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">انتخاب کنید</span>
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
          {numberOfKeywords.map((item) => (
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
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <Listbox value={selectedNumberOfTopics} onChange={setSelectedNumberOfTopics}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedNumberOfTopics.name ?
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedNumberOfTopics.name}</span>
                    
                    : 
                    <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">انتخاب کنید</span>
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
          {numberOfTopics.map((item) => (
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
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <Listbox value={selectedUpdateTime} onChange={setSelectedUpdateTime}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedUpdateTime.name ?
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedUpdateTime.name}</span>
                    
                    : 
                    <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">انتخاب کنید</span>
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
          {updateTime.map((item) => (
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
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <Listbox value={selectedUpdateTime} onChange={setSelectedUpdateTime}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedUpdateTime.name ?
                        <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedUpdateTime.name}</span>
                    
                    : 
                    <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">انتخاب کنید</span>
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
          {updateTime.map((item) => (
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
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsMa" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsMa" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsM" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsM" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isj" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isj" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isi" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isi" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ish" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ish" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isg" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isg" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isf" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isf" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ise" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ise" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[70px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isd" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isd" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isc" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isc" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isb" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isb" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isb" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isb" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
              
                <div className="h-[53px] w-full mb-5 flex justify-center items-center ">
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[22px] xs:ml-[8px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isa" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px] " type="radio" name="Isa" value="false" />
                    خیر
                    </label>
                    </div>
                </div>
            </div>
            <button onClick={() => props.setShowModal(true)} className="w-[154px] xs:w-[110px] h-[87px] rounded-[10px] -mb-12 flex flex-col justify-center px-[5px]  bg-gradient-to-l from-speciale to-specials">
                <div className="flex w-full items-center justify-between mb-2">
                    <p className="text-[20px] xs:text-[12px] font-IRANYekanExtra text-white">ماهیانه</p>
                    <p className="text-[12px] xs:text-[10px] font-IRANYekanMedium text-white border-b-[1px] border-dashed pb-[1px]">شخصی سازی</p>
                </div>
                <div>
                    <p className="text-[20px] xs:text-[13px] font-IRANYekanExtra text-white">125000 تومان</p>
                </div>
            </button>
        </div>
    )
}

export default RegisterRowSpecialOrder;
