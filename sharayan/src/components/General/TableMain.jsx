import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'
import { FaEye } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";

const TableMain = ({setId1,tableName,titleRow,chek,list,setShowDetailModal,setShowEditModal,setShowDeleteModal,setShowManagementModal,setId2}) => {

    let navigate=useNavigate();

    return(
        <div className="w-full h-[700px] border-[0.5px] border-filterGray rounded-[5px]">
          <div className='overflow-x-auto '>
            <table className="w-full min-w-[980px]">
            {
        titleRow?
                <tr className="h-[60px] w-full  border-b-[0.5px] border-filterGray">
                    {chek === true ?
                    <>
                    <th className="text-right pl-4 w-[50px] pr-[17px] text-[15px] font-IRANYekanExtra text-secondColor pt-2">
                       <input className="w-[14px] h-[14px]" type="checkbox" id="title" name="title" value="title1"/>
                    </th>
                    <th className="text-right text-[15px] font-IRANYekanExtra pl-4 text-secondColor">ردیف</th>
                    </> 
                    :
                    <th className="text-right pr-[17px] text-[15px] pl-4 font-IRANYekanExtra text-secondColor">ردیف</th>
                    }
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[0]}</th>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[1]}</th>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[2]}</th>
                    {titleRow[3] === "عملیات" ? 
                    <th className="rounded-l-[15px] text-center pl-[17px] text-[15px] font-IRANYekanExtra text-secondColor">عملیات</th>
                    :
                    titleRow[4] === "عملیات" ?
                    <>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[3]}</th>
                    <th className="rounded-l-[15px] text-center pl-[17px] text-[15px] font-IRANYekanExtra text-secondColor">عملیات</th>
                    </>
                    :
                    titleRow[5] === "عملیات" && tableName != "subscriptionsDetailSpecial" ? 
                    <>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[3]}</th>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[4]}</th>
                    <th className="rounded-l-[15px] text-center pl-[17px] text-[15px] font-IRANYekanExtra text-secondColor">عملیات</th>
                    </>
                    :
                    titleRow[5] === "عملیات"  && tableName === "subscriptionsDetailSpecial" ? 
                    <>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[3]}</th>
                    <th className="text-[15px] pl-4 h-[60px] flex justify-center text-center items-center font-IRANYekanExtra text-secondColor">{titleRow[4]}</th>
                    <th className="rounded-l-[15px] text-center pl-[17px] text-[15px] font-IRANYekanExtra text-secondColor">عملیات</th>
                    </>
                    :
                    
                    titleRow[6] === "عملیات"? 
                    <>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[3]}</th>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[4]}</th>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[5]}</th>
                    <th className="rounded-l-[15px] text-center pl-[17px] text-[15px] font-IRANYekanExtra text-secondColor">عملیات</th>
                    </>
                    :
                    titleRow[3] !== "عملیات" && titleRow[4] !== "عملیات" && titleRow[5] !== "عملیات" ?
                    <>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[3]}</th>
                    <th className="text-[15px] pl-4 text-right font-IRANYekanExtra text-secondColor">{titleRow[4]}</th>
                    </>
                    :
                    null
                    }
                    
                </tr>
                :
                null
            }
            
            {
                        list?.length > 0 && tableName === "users" ?
                        list?.map((item, key) => {
                            return (
                                <tr className="h-[56px] w-full border-b-[0.5px] border-filterGray">
                                <th  className="text-right w-[50px] pr-[17px] pl-4 text-[15px] font-IRANYekanExtra text-secondColor pt-2">
                                   <input className="w-[14px] h-[14px]" type="checkbox" id="title" name="title" value="title1"/>
                                </th>
                                <th  className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{key+1}</th>
                                <th  className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.fullName}</th>
                                <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.company}</th>
                                <th  className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.accountType }</th>
                                <th  className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.accountLeftDays} روز</th>
                                <th  className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.phoneNumber}</th>
                                <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.email}</th>
                                <th ><div className="flex pl-[17px] justify-center items-center">
                                    
                                    <button onClick={(() => {setShowEditModal(true); setId1(item?.id)})} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonYellow flex justify-center items-center"><FaPen size={13} fill="#F7BA34" /></button>
                                    <button onClick={(() => {setShowDeleteModal(true); setId1(item?.id)})} className=" w-[26px] h-[26px] rounded-full bg-bgButtonRed flex justify-center items-center"><FaTrash size={13} fill="#FF0012" /></button>
                                    
                                </div></th>
                            </tr>

                            )
                          })
                          :
                          list?.length > 0 && tableName === "admins" ?
                          list?.map((item,key) => {
                              return (   
                                  <tr className="h-[56px] w-full border-b-[0.5px] border-filterGray">
                                  <th className="text-right pl-4 w-[50px] pr-[17px] text-[15px] font-IRANYekanExtra text-secondColor pt-2">
                                     <input className="w-[14px] h-[14px]" type="checkbox" id="title" name="title" value="title1"/>
                                  </th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{key+1}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.fullName}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.username}</th>
                                  {/* <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.password}</th> */}
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.phoneNumber}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.email}</th>
                                  <th><div className="flex pl-[17px] justify-center items-center">
                                      <button onClick={() => navigate('../adminReport')} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonBlue flex justify-center items-center"><FaEye size={15} fill="#1D93D2" /></button>
                                      <button onClick={(() => {setShowManagementModal(true); setId2(item?.id)})} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonGreen flex justify-center items-center"><IoMdSettings size={17} fill="#69A79C" /></button>
                                      <button onClick={(() => {setShowEditModal(true); setId2(item?.id)})} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonYellow flex justify-center items-center"><FaPen size={13} fill="#F7BA34" /></button>
                                      <button onClick={(() => {setShowDeleteModal(true); setId2(item?.id)})} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonRed flex justify-center items-center"><FaTrash size={13} fill="#FF0012" /></button>
                                      
                                  </div></th>
                              </tr>
  
                              )
                            })
                            :
                            list?.length > 0 && tableName === "adminReport" ?
                          list?.map((item,key) => {
                            const [date, time] = item?.dateTime?.split("T") || ["", ""];
                              return (   
                                  <tr className="h-[56px] w-full border-b-[0.5px] border-filterGray">
                                  <th className="text-[15px] pl-4 pr-[17px] text-right font-IRANYekanBold text-secondColor">{key+1}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.admin?.username}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{date}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{time}</th>
                                  <th className="text-[15px] pl-[17px] text-right font-IRANYekanBold text-secondColor">{item?.description}</th>
                              </tr>
  
                              )
                            })
                            :
                            list?.length > 0 && tableName === "subscriptions" ?
                          list?.map((item,key) => {
                              return (   
                                  <tr className="h-[56px] w-full border-b-[0.5px] border-filterGray">
                                  <th className="text-right pl-4 w-[50px] pr-[17px] text-[15px] font-IRANYekanExtra text-secondColor pt-2">
                                   <input className="w-[14px] h-[14px]" type="checkbox" id="title" name="title" value="title1"/>
                                </th>
                                <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{key+1}</th>
                                <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.subscriptionType}</th>
                                <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.numberOfUsers}</th>
                                <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor"></th>
                                {item?.subscriptionType === "ویژه" ?
                                <th><div className="flex pl-[17px] justify-center items-center">
                                <button onClick={() => navigate('../detailSubscription',{state:{title: item?.subscriptionType}})} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgDarkGray flex justify-center items-center"><FaEye size={15} fill="#2E3F59" /></button>
                                {/* <button onClick={() => navigate('../editSpecialSubscription')} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonYellow flex justify-center items-center"><FaPen size={13} fill="#F7BA34" /></button> */}
                                <button onClick={() => navigate('../detailSubscriptionSpecial')} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonYellow flex justify-center items-center"><FaPen size={13} fill="#F7BA34" /></button>
                                {/* <button onClick={() => setShowDeleteModal(true)} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonRed flex justify-center items-center"><FaTrash size={13} fill="#FF0012" /></button> */}
                                </div></th>
                                :
                                <th><div className="flex pl-[17px] justify-center items-center">
                                <button onClick={() => navigate('../detailSubscription',{state:{title: item?.subscriptionType}})} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgDarkGray flex justify-center items-center"><FaEye size={15} fill="#2E3F59" /></button>
                                <button onClick={() => navigate('../editSubscription',{state:{title: item?.subscriptionType}})} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonYellow flex justify-center items-center"><FaPen size={13} fill="#F7BA34" /></button>
                                 
                                </div></th>
                                }
                                
                                  
                              </tr>
  
                              )
                            })
                            :
                            list?.length > 0 && tableName === "subscriptionsDetail" ?
                          list?.map((item,key) => {
                              return (   
                                  <tr className="h-[56px] w-full border-b-[0.5px] border-filterGray">
                                    <th className="text-right pl-4 w-[50px] pr-[17px] text-[15px] font-IRANYekanExtra text-secondColor pt-2">
                                     <input className="w-[14px] h-[14px]" type="checkbox" id="title" name="title" value="title1"/>
                                  </th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{key+1}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.fullName}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.creationTime}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.email}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.leftDays} روز</th>
                                  <th><div className="flex pl-[17px] justify-center items-center">
                                <button onClick={(() => {setShowEditModal(true); setId2(item?.id)})} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonYellow flex justify-center items-center"><FaPen size={13} fill="#F7BA34" /></button>
                                <button onClick={(() => {setShowDeleteModal(true); setId2(item?.id)})} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonRed flex justify-center items-center"><FaTrash size={13} fill="#FF0012" /></button>
                                </div></th>
                                  
                              </tr>
  
                              )
                            })
                            :
                            list?.length > 0 && tableName === "subscriptionsDetailSpecial" ?
                          list?.map((item) => {
                              return (   
                                  <tr className="h-[56px] w-full border-b-[0.5px] border-filterGray">
                                    <th className="text-right pl-4 w-[50px] pr-[17px] text-[15px] font-IRANYekanExtra text-secondColor pt-2">
                                     <input className="w-[14px] h-[14px]" type="checkbox" id="title" name="title" value="title1"/>
                                  </th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.id}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.name}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.Date}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.mobileNumber}</th>
                                  <th className="text-[15px] pl-4 text-right font-IRANYekanBold text-secondColor">{item?.email}</th>
                                  {item?.status === "جدید" ?
                                  <th className="text-[15px] pl-4 h-[60px] flex text-center justify-center items-center font-IRANYekanBold text-secondColor"><div className="w-[111px] h-[24px] rounded-[50px] bg-textYellow flex items-center justify-center"><p className="font-IRANYekanExtra text-[12px] text-white">{item?.status}</p></div></th>
                                  :
                                  item?.status === "در انتظار پرداخت" ?
                                  <th className="text-[15px] pl-4 h-[60px] flex text-center justify-center items-center font-IRANYekanBold text-secondColor"><div className="w-[111px] h-[24px] rounded-[50px] bg-statusRed flex items-center justify-center"><p className="font-IRANYekanExtra text-[12px] text-white">{item?.status}</p></div></th>
                                  :
                                  item?.status === "پرداخت شده" ?
                                  <th className="text-[15px] pl-4 h-[60px] flex text-center justify-center items-center font-IRANYekanBold text-secondColor"><div className="w-[111px] h-[24px] rounded-[50px] bg-statusGreen flex items-center justify-center"><p className="font-IRANYekanExtra text-[12px] text-white">{item?.status}</p></div></th>
                                  :
                                  null
                                  }
                                  <th><div className="flex pl-[17px] justify-center items-center">
                                  <button onClick={() => navigate('../specialSubscriptionRequestInfo')} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgDarkGray flex justify-center items-center"><FaEye size={15} fill="#2E3F59" /></button>
                                <button onClick={(() => {setShowDeleteModal(true); setId2(item?.id)})} className="ml-[5px] w-[26px] h-[26px] rounded-full bg-bgButtonRed flex justify-center items-center"><FaTrash size={13} fill="#FF0012" /></button>
                                </div></th>
                                  
                              </tr>
  
                              )
                            })
                            :
                            null
                        
                      }
            </table>
            </div>

        </div>
    )
}

export default TableMain;