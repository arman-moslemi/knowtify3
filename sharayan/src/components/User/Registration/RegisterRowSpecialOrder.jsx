import { useState } from 'react'
import {  Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { useTranslation } from "react-i18next";
import SelectBoxIcon from '../../../assets/icon/User/SelectBoxIcon'

const topicNumber = [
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
const keywordNumber = [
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
const mentionNumber = [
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
const reportNumber = [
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
const mentionUpdateTime = [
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
const chatbot = [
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

const RegisterRowSpecialOrder = (props) => {

   const [selectedTopicNumber, setSelectedTopicNumber] = useState("")
   const [selectedKeywordNumber, setSelectedKeywordNumber] = useState("")
   const [selectedMentionNumber, setSelectedMentionNumber] = useState("")
   const [selectedreportNumber, setSelectedReportNumber] = useState("")
   const [selectedUpdateTime, setSelectedUpdateTime] = useState("")
   const [selectedChatbot , setSelectedChatbot] = useState("") 
   const { t, i18n } = useTranslation("registerTable");
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";

  const opts = t("special.options", { returnObjects: true }) || {};
  const toList = (arr) => (arr || []).map((name, idx) => ({ id: idx + 1, name }));
   const topicNumber = toList(opts.topicNumber);
 const keywordNumber = toList(opts.keywordNumber);
 const mentionNumber = toList(opts.mentionNumber);
 const reportNumber = toList(opts.reportNumber);
 const mentionUpdateTime = toList(opts.mentionUpdateTime);
 const chatbot = toList(opts.chatbot);
    return(
        <div dir={dir} className="w-full h-[1190px] rounded-[10px] bg-white shadow-row flex flex-col items-center">
            <div className=" w-[154px] xs:w-[110px] relative h-[89px] rounded-[10px] flex justify-center items-center -mt-[18px] bg-gradient-to-l from-speciale to-specials ">
            <p className={`text-[30px] xs:text-[20px] ${isFA ? "font-IRANYekanExtra" : "font-EnglishTitle"} text-white`}>
         {t("special.badgeTitle")}
       </p>
                <div className=" w-4 h-4 bg-transparent right-0 -mb-[40.5px] shadow-4xl  absolute rounded-br-[12px]"></div>
                <div className=" w-4 h-4 bg-transparent left-0 -mb-[40.5px] shadow-4xl2  absolute rounded-bl-[12px]"></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 right-0 -skew-y-12 "></div>
                <div className="absolute bg-white w-[78px] h-[18px] -mb-[7px] bottom-0 left-0 skew-y-12 "></div>
            </div>
            <div className="w-full">
                <div className="h-[70px] w-full mt-[20px] flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <Listbox value={selectedTopicNumber} onChange={setSelectedTopicNumber}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedTopicNumber.name
           ? <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedTopicNumber.name}</span>
           : <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">{t("special.select_placeholder")}</span>}
        
                            
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                            <SelectBoxIcon aria-hidden="true"/>
                        </span>
                    </ListboxButton>

                    <ListboxOptions
          transition
          className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white  text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
        >
          {topicNumber.map((item) => (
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
                <Listbox value={selectedKeywordNumber} onChange={setSelectedKeywordNumber}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedKeywordNumber.name
           ? <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedKeywordNumber.name}</span>
           : <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">{t("special.select_placeholder")}</span>}
        
                            
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                            <SelectBoxIcon aria-hidden="true"/>
                        </span>
                    </ListboxButton>

                    <ListboxOptions
          transition
          className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white  text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
        >
          {keywordNumber.map((item) => (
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
                <Listbox value={selectedMentionNumber} onChange={setSelectedMentionNumber}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedMentionNumber.name
           ? <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedMentionNumber.name}</span>
           : <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">{t("special.select_placeholder")}</span>}
         
                            
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                            <SelectBoxIcon aria-hidden="true"/>
                        </span>
                    </ListboxButton>

                    <ListboxOptions
          transition
          className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white  text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
        >
          {mentionNumber.map((item) => (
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
                <Listbox value={selectedreportNumber} onChange={setSelectedReportNumber}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedreportNumber.name
           ? <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedreportNumber.name}</span>
           : <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">{t("special.select_placeholder")}</span>}
        
                            
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                            <SelectBoxIcon aria-hidden="true"/>
                        </span>
                    </ListboxButton>

                    <ListboxOptions
          transition
          className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white  text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
        >
          {reportNumber.map((item) => (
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
                        {selectedUpdateTime.name
           ? <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedUpdateTime.name}</span>
           : <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">{t("special.select_placeholder")}</span>}
        
                            
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                            <SelectBoxIcon aria-hidden="true"/>
                        </span>
                    </ListboxButton>

                    <ListboxOptions
          transition
          className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white  text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
        >
          {mentionUpdateTime.map((item) => (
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
                <Listbox value={selectedChatbot} onChange={setSelectedChatbot}>
                    {/* <Label className="block text-sm/6 font-medium text-gray-900">Assigned to</Label> */}
                    <div className="relative">
                    <ListboxButton className="relative w-[114px] h-[30px] cursor-default rounded-md bg-white py-1 pl-3 pr-2 text-right  ring-[1px] ring-inset ring-gray2 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm/6">
                        <span className="flex items-center">
                        {selectedChatbot.name
           ? <span className="ml-3 block truncate font-IRANYekanMedium text-[12px]">{selectedChatbot.name}</span>
           : <span className="ml-3 block truncate font-IRANYekanMedium text-[12px] text-gray2">{t("special.select_placeholder")}</span>}
        
                            
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 ml-3 flex items-center pr-2">
                            <SelectBoxIcon aria-hidden="true"/>
                        </span>
                    </ListboxButton>

                    <ListboxOptions
          transition
          className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white  text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
        >
          {chatbot.map((item) => (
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
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsMa" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsMa" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsMa" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsMa" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                    <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsMa" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsMa" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsM" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="IsM" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isj" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isj" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isi" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isi" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ish" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ish" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isg" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isg" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isf" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isf" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ise" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Ise" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[70px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isd" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isd" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center border-b-[1px] border-dashed border-borderGray">
                <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isc" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isc" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
                <div className="h-[53px] w-full flex justify-center items-center ">
                <div className="flex items-center justify-center">
                    <label className={`flex items-center justify-center font-IRANYekanBold text-[15px] ${isFA ?  "ml-[22px]": "mr-[22px]" } xs:ml-[8px]`}>
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isb" value="true" />
                    {t("special.yes")}
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="Isb" value="false" />
                    {t("special.no")}
                    </label>
                    </div>
                </div>
               
            </div>
            <button onClick={() => props.setShowModal(true)} className="w-[154px] xs:w-[110px] h-[87px] rounded-[10px] -mb-12 flex flex-col justify-center px-[5px]  bg-gradient-to-l from-speciale to-specials">
                <div className="flex w-full items-center justify-between mb-2">
                <p className={`text-[20px] xs:text-[12px] ${isFA ? "font-IRANYekanExtra" : "font-EnglishTitle"} text-white`}>
          {t("special.monthly")}         </p>
         <p className={`${isFA ? "font-IRANYekanMedium" : "font-EnglishFont"} text-[12px] xs:text-[10px] text-white border-b-[1px] border-dashed pb-[1px]`}>
          {t("special.customize")}
</p>
                </div>
                <div>
                <p className={`text-[20px] xs:text-[13px] ${isFA ? "font-IRANYekanExtra" : "font-EnglishTitle"} text-white`}>
          {t("special.pricing.amount")} {t("labels.price_suffix")}
        </p>
                </div>
            </button>
        </div>
    )
}

export default RegisterRowSpecialOrder;
