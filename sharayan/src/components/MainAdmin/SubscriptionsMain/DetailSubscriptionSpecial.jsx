import { axiosReqAdmin } from "../../../commons/axiosReqAdmin";
import { useState, useEffect } from "react";
import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain, MainModal } from "../../../components";


const titleRow = ["نام و نام خانوادگی","تاریخ درخواست","شماره تماس","آدرس ایمیل","وضعیت","عملیات"];

const list = [
  {
    id: "1",
    name: "ایمان ایمانی",
    Date: "1403/07/12",
    mobileNumber: "09120759684",
    email: "a.imani@yahoo.com",
    status: "جدید",
  },
  {
    id: "2",
    name: "ایمان ایمانی",
    Date: "1403/07/12",
    mobileNumber: "09120759684",
    email: "a.imani@yahoo.com",
    status: "در انتظار پرداخت",
  },
  {
    id: "3",
    name: "ایمان ایمانی",
    Date: "1403/07/12",
    mobileNumber: "09120759684",
    email: "a.imani@yahoo.com",
    status: "پرداخت شده",
  },
  
  ];

const DetailSubscriptionSpecial = (props) => {

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showWarningModal, setShowWarningModal] = useState(false);
    const [data, setData] = useState([]);
    const [rowId, setRowId] = useState(0);
    
      const getData = async () => {
        try {
          const response = await axiosReqAdmin("Admins/GetSpecialAccountsRequestsAsync", "get");
          console.log("Response from API:");
          console.log(response);
    
          if (response?.status === 200 || response?.status === 204) {
            const data = response?.data || [];
            setData(data);
            // var prot = []
            // setCount(response.data?.count)
            // const rawList = response.data?.data || [];
            // setRawUserList(rawList);
            // setData(prot);
          }
    
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      };
      useEffect(() => {
        getData();
      }, []);

    const deleteModalFunction = async () => {
    if (rowId === 0) return;

    try {
      const response = await axiosReqAdmin(
        `Admins/DeleteSpecialAccountRequestAsync/${rowId}`,
        "delete"
      );

      if (response?.status === 200) {
        // ✅ Remove from table
        // setData((prev) => prev.filter((item) => item.id !== selectedRow.id));
        setShowDeleteModal(false);
        setRowId(0);
        getData();
      } else {
        console.error("Failed to delete user:", response);
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  
    const warningModalFunction = () => {
      setShowWarningModal(false);
    }



    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">اشتراک ویژه</p>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction={()=>setShowWarningModal(true)} ><p className="text-[15px] font-IRANYekanExtra">گزارش‌گیری</p></ButtonMain>
                    </div>
                    

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain tableName={'subscriptionsDetailSpecial'} titleRow={titleRow} list={list} chek={true} 
                    setShowDeleteModal={setShowDeleteModal} setId2={setRowId}  />
                </div>

            </div>
            {showDeleteModal ? <MainModal title={'حذف اشتراک کاربر'} buttonName={'حذف'} setShowModal={setShowDeleteModal} modalFunction={deleteModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">آیا از حذف اشتراک کاربر انتخاب شده مطمئن هستید؟</p></div></MainModal> : null}
            {showWarningModal ? <MainModal title={'هشدار'} setShowModal={setShowWarningModal} modalFunction={warningModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">ابتدا حداقل یک کاربر را انتخاب کنید</p></div></MainModal> : null}
            
        </div>
    )
}

export default DetailSubscriptionSpecial;