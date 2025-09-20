import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useState, useEffect, useRef } from 'react'
import { fetchAccountsUsers, selectAllAccountsUsers, selectAccountsUserById, deleteApiAccountsUser, updateApiAccountsUser } from "../../../reducers/mainAdminReducers/accountsUsersSlice";
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'universal-cookie';
import { FaUsers } from "react-icons/fa";
import {ButtonMain, TableMain, MainModal, DetailSubscriptionEditModal} from "../../../components";


const titleRow = ["نام و نام خانوادگی","تاریخ خرید اشتراک","ایمیل","مدت زمان باقی مانده","عملیات"];

const DetailSubscription = (props) => {

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showWarningModal, setShowWarningModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [id1, setId1] = useState(0);
    const [initialValues, setInitialValues] = useState({
        accountType: '',
        leftDays: ''
    });
    const formSubmitRef = useRef(null);

    const dispatch = useDispatch();
    let navigate = useNavigate();

    const accountsUsers = useSelector(selectAllAccountsUsers);
    const accountsUser = useSelector((state)=> selectAccountsUserById(state,id1));

    // ✅ fill initialValues when user changes
    useEffect(() => {
        if (id1 && accountsUser) {
            setInitialValues({
                accountType: props.title === 'برنزی'? 'bronze': props.title === 'نقره ای'? 'silver': props.title === 'طلایی'? 'golden': props.title === 'ویژه'? 'special': '',
                leftDays: accountsUser.leftDays || '',
            });
        }
    }, [id1, accountsUser]);

    const deleteModalFunction = () => {
      if (accountsUser) {
            dispatch(deleteApiAccountsUser(accountsUser.id))
          }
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
          if (props.title === 'برنزی') {
            dispatch(fetchAccountsUsers('bronze'));
          }
          else if (props.title === 'نقره ای') {
            dispatch(fetchAccountsUsers('silver'));
          }
          else if (props.title === 'طلایی') {
            dispatch(fetchAccountsUsers('golden'));
          }
          else if (props.title === 'ویژه') {
            dispatch(fetchAccountsUsers('special'));
          }
          else {
            return(null);
          }
        }
    };
        
    useEffect(() => {
        auth()
    }, [dispatch, props.title]);

    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">کاربران اشتراک {props.title}</p>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction={()=>setShowWarningModal(true)} ><p className="text-[15px] font-IRANYekanExtra">گزارش‌گیری</p></ButtonMain>
                    </div>
                </div>

                <div className="pt-[20px] px-[15px] pb-[100px]">
                    <TableMain 
                      tableName={'subscriptionsDetail'} 
                      titleRow={titleRow} 
                      list={accountsUsers} 
                      chek={true} 
                      setShowDeleteModal={setShowDeleteModal} 
                      setShowEditModal={setShowEditModal} 
                      setId2={setId1}/>
                </div>
            </div>

            {/* Delete Modal */}
            {showDeleteModal && (
              <MainModal 
                title={'حذف اشتراک کاربر'} 
                buttonName={'حذف'} 
                setShowModal={setShowDeleteModal} 
                modalFunction={deleteModalFunction}>
                  <div className="flex justify-center items-center pt-[20px] pb-[28px]">
                    <p className="font-IRANYekanBold text-[15px] text-secondColor">
                      آیا از حذف اشتراک کاربر انتخاب شده مطمئن هستید؟
                    </p>
                  </div>
              </MainModal>
            )}

            {/* Warning Modal */}
            {showWarningModal && (
              <MainModal 
                title={'هشدار'} 
                setShowModal={setShowWarningModal} 
                modalFunction={warningModalFunction}>
                  <div className="flex justify-center items-center pt-[20px] pb-[28px]">
                    <p className="font-IRANYekanBold text-[15px] text-secondColor">
                      ابتدا حداقل یک کاربر را انتخاب کنید
                    </p>
                  </div>
              </MainModal>
            )}

            {/* ✅ Edit Modal with Formik */}
            {showEditModal && (
              <MainModal
                w={"40%"}
                title={"ویرایش اشتراک کاربر"}
                buttonName={"ویرایش"}
                setShowModal={setShowEditModal}
                modalFunction={() => {
                  if (formSubmitRef.current) {
                    formSubmitRef.current(); // trigger formik submit
                  }
                }}
              >
                <DetailSubscriptionEditModal
                  initialValues={initialValues}
                  setInitialValues={setInitialValues}
                  submitRef={formSubmitRef}
                  onSubmit={(values) => {
                    dispatch(updateApiAccountsUser({ id: id1, user: { ...values } }))
                      .unwrap()
                      .then(() => {
                        dispatch(fetchAccountsUsers(
        props.title === 'برنزی'
          ? 'bronze'
          : props.title === 'نقره ای'
          ? 'silver'
          : props.title === 'طلایی'
          ? 'golden'
          : 'special'
      ));
                        setShowEditModal(false);
                      })
                      .catch((err) => {
                        console.error("Update failed:", err);
                      });
                  }}
                />
              </MainModal>
            )}
        </div>
    )
}

export default DetailSubscription;