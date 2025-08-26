import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain} from "../../../components";
import { useState, useEffect } from 'react'
import {  Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import SelectBoxIcon from '../../../assets/icon/User/SelectBoxIcon'
import {MainModal, SystemUsersEditModal} from '../../../components'
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useRef } from "react";
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'universal-cookie';
import { fetchUsers, selectAllUsers, selectUserById,deleteApiUser, updateApiUser } from "../../../reducers/mainAdminReducers/usersSlice";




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

const titleRow = ["نام و نام خانوادگی","نام شرکت","اشتراک","زمان باقی مانده","شماره تماس","آدرس ایمیل","عملیات"];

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

  const [id1, setId1] = useState(0);
  const formSubmitRef = useRef(null);
  let navigate = useNavigate();

  const users = useSelector(selectAllUsers);
  const user = useSelector((state)=> selectUserById(state,id1));
  const userStatus = useSelector(state => state.users.status);

    const dispatch = useDispatch();

    const [initialValues, setInitialValues] = useState({
    fullName: '',
    company: '',
    phoneNumber: '',
    email: '',
  });

    // const [fullName, setFullName] = useState(user.fullName);
    // const [company, setCompany] = useState(user.company);
    // const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber);
    // const [email, setEmail] = useState(user.email);

    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showWarningModal, setShowWarningModal] = useState(false);
    const [sortByTime, setSortByTime] = useState(false);


    const [selectedSubscriptionType, setSelectedSubscriptionType] = useState("")
    const [selectedRemainingSubscriptionTime, setSelectedRemainingSubscriptionTime] = useState("")
    


    

    

    // const fullNameChange = (e) => setFullName(e.target.value);
    // const companyChange = (e) => setCompany(e.target.value);
    // const phoneNumberChange = (e) => setPhoneNumber(e.target.value);
    // const emailChange = (e) => setEmail(e.target.value);

    const handleSubmitForm = () => {
      if (initialValues.fullName && initialValues.company && initialValues.phoneNumber && initialValues.email) {
        dispatch(updateApiUser({ id: id1,user: {id: id1, fullName:initialValues.fullName,
          company:initialValues.company,phoneNumber:initialValues.phoneNumber,email:initialValues.email}}))
      }
      setShowEditModal(false);
      dispatch(fetchUsers());
    }
    const handleDelete = () => {
      if (user) {
        dispatch(deleteApiUser(user.id))
      }
      setShowDeleteModal(false);
      
    }
    // const handleDelete = () => {
    //     if (admin) {
    //       dispatch(deleteApiAdmin(admin.id))
    //     }
    //     setShowDeleteModal(false);
    //   }



    const detailModalFunction = () => {
      setShowDetailModal(false);
    }
    const warningModalFunction = () => {
      setShowWarningModal(false);
    }

    const GetData = () => {
      console.log(555)
      console.log(user)
      if(id1!=0)
    {  setInitialValues({
          fullName: user.fullName || '',
          company: user.company || '',
          phoneNumber: user.phoneNumber || '',
          email: user.email || '',
          

        });}
    }

    const auth = async () => {
    const cookies = new Cookies();
    var token = cookies.get('token');
    if (!token) {
       navigate("/loginAdmin"); 
    } else {
      dispatch(fetchUsers(sortByTime));
    }
  };

    useEffect(() => {
     auth()
}, [sortByTime, dispatch]);

     useEffect(() => {
    GetData()
  }, [id1])

    return(
        <div className="px-5 ">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex h800:flex-col h800:items-start justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center h800:mb-2">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">کاربران سامانه</p>
                    </div>
                    <div className="flex items-center h800:flex-wrap">
                        <p className="font-IRANYekanBold mb-2 text-[13px] ml-2">مرتب سازی بر اساس :</p>
                        <div className="ml-[6px] mb-2">
                        <button onClick={()=> setSortByTime(false)} className={`w-fit h-[34px] flex justify-center items-center ${sortByTime? 'bg-silvers' : 'bg-mainColor'}  py-2 px-3 cursor-pointer rounded-md`}><p className="text-[14px] text-white font-IRANYekanBold">نام</p></button>
                        </div>
                        <div className="ml-5 mb-2">
                        <button onClick={()=> setSortByTime(true)} className={`w-fit h-[34px] flex justify-center items-center ${sortByTime? 'bg-mainColor' : 'bg-silvers'}  py-2 px-3 cursor-pointer rounded-md`}><p className="text-[14px] text-white font-IRANYekanBold">مدت زمان باقی‌مانده اشتراک</p></button>
                        </div>
                        <div className="w-[107px] h-[40px] h800:h-[30px] mb-2">
                        <ButtonMain btFunction={()=>setShowWarningModal(true)}><p className="text-[15px] h800:text-[13px] font-IRANYekanExtra">پشتیبان گیری</p></ButtonMain>
                        </div>

                    </div>

                </div>
                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain setId1={setId1} tableName={'users'} titleRow={titleRow} list={users} chek={true}
                    setShowDetailModal={setShowDetailModal} setShowEditModal={setShowEditModal} setShowDeleteModal={setShowDeleteModal}/>
                </div>

            </div>
            {showDeleteModal ? <MainModal w={'22%'} title={'حذف کاربر'} buttonName={'حذف'} setShowModal={setShowDeleteModal} modalFunction={handleDelete} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">آیا از حذف ادمین انتخاب شده مطمئن هستید؟</p></div></MainModal> : null}
            {showDetailModal ? <MainModal w={'22%'} title={'x'} buttonName={'x'} setShowModal={setShowDetailModal} modalFunction={detailModalFunction}><p>slm</p></MainModal> : null} 
            {showEditModal ? <MainModal
          w={"40%"}
          title={"ویرایش کاربر"}
          buttonName={"ویرایش"}
          setShowModal={setShowEditModal}
          modalFunction={() => {
            if (formSubmitRef.current) {
              formSubmitRef.current(); // triggers Formik handleSubmit
            }
          }}
        >
          <SystemUsersEditModal
            initialValues={initialValues}
            setInitialValues={setInitialValues}
            submitRef={formSubmitRef}
            onSubmit={(values) => {
  dispatch(updateApiUser({ id: id1, user: { id: id1, ...values } }))
    .unwrap()
    .then(() => {
      dispatch(fetchUsers());
      setShowEditModal(false);
    })
    .catch((err) => {
      console.error("Update failed:", err);
    });
}}
          />
        </MainModal> : null}
            {showWarningModal ? <MainModal w={'22%'} title={'هشدار'} setShowModal={setShowWarningModal} modalFunction={warningModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">ابتدا حداقل یک کاربر را انتخاب کنید</p></div></MainModal> : null}
        </div>
    )
}

export default SystemUsers;