import { LocationIcon } from "../../../assets/icon";
import Flag1 from "../../../assets/img/Flags/flag1.png";
import Flag2 from "../../../assets/img/Flags/flag2.png";
import Flag3 from "../../../assets/img/Flags/flag3.png";
import Flag4 from "../../../assets/img/Flags/flag4.png";
import Flag5 from "../../../assets/img/Flags/flag5.png";
import { FaCaretDown ,FaEye} from "react-icons/fa";
import React, { useState } from 'react';
import {ButtonMain} from "../..";



const City = ({props}) => {
  
    const [tableData,setTableData] = useState ([
        { listNumber: "1",
        cityName: "تهران",
        pmNumber:"5263",
        positive:"45",
        negative:"369",
        neutral:"784",
      
        },
        { listNumber: "2",
        cityName: "قم",
        pmNumber:"4695",
        positive:"123",
        negative:"12",
        neutral:"54",
      
        },
        { listNumber: "3",
        cityName: "مشهد",
        pmNumber:"1269",
        positive:"56",
        negative:"745",
        neutral:"563",
      
        },
        { listNumber: "4",
        cityName: "بجنورد",
        pmNumber:"546",
        positive:"786",
        negative:"856",
        neutral:"747",
      
        },
        { listNumber: "5",
        cityName: "بابل",
        pmNumber:"412",
        positive:"145",
        negative:"61",
        neutral:"194",
      
        },
        { listNumber: "6",
        cityName: "تهران",
        pmNumber:"5263",
        positive:"45",
        negative:"369",
        neutral:"784",
      
        },
        { listNumber: "7",
        cityName: "قم",
        pmNumber:"4695",
        positive:"123",
        negative:"12",
        neutral:"54",
      
        },
        { listNumber: "8",
        cityName: "مشهد",
        pmNumber:"1269",
        positive:"56",
        negative:"745",
        neutral:"563",
      
        },
        { listNumber: "9",
        cityName: "بجنورد",
        pmNumber:"546",
        positive:"786",
        negative:"856",
        neutral:"747",
      
        },
        { listNumber: "10",
        cityName: "بابل",
        pmNumber:"412",
        positive:"145",
        negative:"61",
        neutral:"194",
      
        },
        
    ]);

  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState("7 روز گذشته");
  const [visibleRows, setVisibleRows] = useState(5); // تعداد اولیه ردیف‌های قابل مشاهده
  const handleTimeRangeSelect = (timeRange) => {
    setSelectedTimeRange(timeRange);
    setIsTimeDropdownOpen(false);
  };

  const toggleTimeDropdown = () => {
    setIsTimeDropdownOpen(!isTimeDropdownOpen);
  };
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("ایران");

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setIsCountryDropdownOpen(false);
  };

  const toggleCountryDropdown = () => {
    setIsCountryDropdownOpen(!isCountryDropdownOpen);
  };
  const loadMoreRows = () => {
    setVisibleRows(prev => prev + 5); // اضافه کردن 5 ردیف بیشتر
};
  return (
    <>
      <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
        <div className="flex items-center">
          <LocationIcon fill="#c1c1c1" />
          <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
            شهرها
          </span>
        </div>
        <div className="flex items-center">
          <span className="font-IRANYekanBold text-[15px] text-black mr-2">
            انتخاب کشور
          </span>
          <div className="relative mr-2">
            <div
              className="border border-midGray rounded-[5px] w-[125px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
              onClick={toggleCountryDropdown}
            >
              <span className="text-midGray text-[12px]">{selectedCountry}</span>
              <FaCaretDown fill="#c1c1c1" />
            </div>

            {isCountryDropdownOpen && (
              <div className="absolute left-0 mt-0 w-[125px] bg-white rounded-md shadow-dropbox-shadow z-10">
                <ul>
                  <li
                    onClick={() => handleCountrySelect("آمریکا")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    آمریکا
                  </li>
                  <li
                    onClick={() => handleCountrySelect("کانادا")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    کانادا
                  </li>
                  <li
                    onClick={() => handleCountrySelect("بحرین")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                   بحرین
                  </li>
                  <li
                    onClick={() => handleCountrySelect("چین")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    چین
                  </li>
                 
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center">
          <span className="font-IRANYekanBold text-[15px] text-black mr-2">
            انتخاب بازه زمانی
          </span>
          <div className="relative mr-2">
            <div
              className="border border-midGray rounded-[5px] w-[125px] h-[35px] font-IRANYekanMedium text-midGray px-[10px] flex items-center justify-between cursor-pointer"
              onClick={toggleTimeDropdown}
            >
              <span className="text-midGray text-[12px]">{selectedTimeRange}</span>
              <FaCaretDown fill="#c1c1c1" />
            </div>

            {isTimeDropdownOpen && (
              <div className="absolute left-0 mt-0 w-[125px] bg-white rounded-md shadow-dropbox-shadow z-10">
                <ul>
                  <li
                    onClick={() => handleTimeRangeSelect("امروز")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    امروز
                  </li>
                  <li
                    onClick={() => handleTimeRangeSelect("روز گذشته")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    روز گذشته
                  </li>
                  <li
                    onClick={() => handleTimeRangeSelect("7 روز گذشته")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    7 روز گذشته
                  </li>
                  <li
                    onClick={() => handleTimeRangeSelect("30 روز گذشته")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    30 روز گذشته
                  </li>
                  <li
                    onClick={() => handleTimeRangeSelect("سال گذشته")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    سال گذشته
                  </li>
                  <li
                    onClick={() => handleTimeRangeSelect("بازه دلخواه")}
                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer font-IRANYekanMedium text-[12px]"
                  >
                    بازه دلخواه
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="overflow-x-auto w-[96%] mx-auto my-[20px] rounded-lg border border-[#f1f1f3]" >
            <table className="table-auto w-full border-collapse  ">
                
                <thead className="">
                    <tr>
                        <th className="w-1/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">ردیف</th>
                        <th className="w-3/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">نام شهر</th>
                        <th className="w-3/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">تعداد پیام</th>
                        <th className="w-5/12 border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">احساسات</th>

                    </tr>
                </thead>
           
                <tbody>
                {tableData.slice(0, visibleRows).map((row, index) => (
                        <tr
                            key={index}
                            className={`${
                                index % 2 === 0 ? "bg-white" : "bg-gray-50"
                            } last:border-b-0 border-b border-dashed border-[#f1f1f3]`}
                        >
                    <td className=" px-4 py-[20px]  text-right text-sm font-IRANYekanMedium">
                               {row.listNumber}
                            </td>
                            <td className=" px-4 py-[20px]  text-right flex items-center text-base font-IRANYekanMedium">
                               <span>{row.cityName}</span>
                            </td>
                            <td className=" px-4 py-[20px]  text-center text-base font-IRANYekanMedium">
                               {row.pmNumber}
                            </td>
                            <td className=" px-4 py-[20px] gap-2 grid grid-cols-3 text-center text-base font-IRANYekanMedium">
                                <div className="col-span-1">
                                    <span className="text-[#6eab61]">
                                        {row.positive}
                                    </span>
                                </div>
                                <div className="col-span-1">
                                <span className="text-[#929292]">
                                        {row.neutral}
                                    </span>
                                </div>
                                <div className="col-span-1">
                                <span className="text-[#ff0012]">
                                        {row.negative}
                                    </span>
                                </div>
                            </td>
                          
                        </tr>
                    ))} 
                    
                        
                  
                </tbody>
            </table>
                         
        </div>
    <div className="w-[140px] h-[40px] mx-auto block mb-5">
                <ButtonMain text="14" btFunction={loadMoreRows}>
                    <p className="text-[16px]">
                        مشاهده بیشتر
                    </p>
                </ButtonMain>
                </div>  
 
    </>
  );
};

export default City;
