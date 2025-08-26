import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain, MainModal} from "../../../components";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useState, useEffect } from 'react'
import { fetchAccounts, selectAllAccounts, selectAccountById } from "../../../reducers/mainAdminReducers/accountsSlice";
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'universal-cookie';


const titleRow = ["نوع اشتراک","تعداد کاربران","","عملیات"];



const SubscriptionsMain = (props) => {

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showWarningModal, setShowWarningModal] = useState(false);
    const dispatch = useDispatch();
    let navigate = useNavigate();

    const accounts = useSelector(selectAllAccounts);

    const deleteModalFunction = () => {
      setShowDeleteModal(false);
    }
    const warningModalFunction = () => {
      setShowWarningModal(false);
    }

    const auth = async () => {
        const cookies = new Cookies();
        var token = cookies.get('token');
        if (!token) {
           navigate("/loginAdmin"); 
        } else {
          dispatch(fetchAccounts());
          
        }
      };
    
        useEffect(() => {
         auth()
    }, [dispatch]);

       console.log('ss');
        console.log(accounts);

    const list = accounts
    ? [
        { subscriptionType: "برنزی", numberOfUsers: accounts["bronzeAccountCount"] },
        { subscriptionType: "نقره ای", numberOfUsers: accounts["silverAccountCount"] },
        { subscriptionType: "طلایی", numberOfUsers: accounts["goldAccountCount"] },
        { subscriptionType: "ویژه", numberOfUsers: accounts["specialAccountCount"] },
      ]
    : [];
        
     

    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">اشتراک ها</p>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction={()=>setShowWarningModal(true)} ><p className="text-[15px] font-IRANYekanExtra">گزارش‌گیری</p></ButtonMain>
                    </div>
                    

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain tableName={'subscriptions'} titleRow={titleRow} list={list} chek={true} 
                    setShowDeleteModal={setShowDeleteModal} />
                </div>

            </div>
            {showDeleteModal ? <MainModal w={'22%'} title={'حذف اشتراک'} buttonName={'حذف'} setShowModal={setShowDeleteModal} modalFunction={deleteModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">آیا از حذف اشتراک انتخاب شده مطمئن هستید؟</p></div></MainModal> : null}
            {showWarningModal ? <MainModal w={'22%'} title={'هشدار'} setShowModal={setShowWarningModal} modalFunction={warningModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">ابتدا حداقل یک اشتراک را انتخاب کنید</p></div></MainModal> : null}
        </div>
    )
}

export default SubscriptionsMain;