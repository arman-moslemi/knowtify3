import { useEffect } from "react";
import { FaUsers } from "react-icons/fa";
import { ButtonMain, TableMain, MainModal, SystemAdminsCreateOrEditModal, SystemAdminsManagementModal } from "../../../components";
import { useState } from 'react'
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'universal-cookie';
import { selectAllAdmins, adminAdd, selectAdminById, adminUpdate, adminDelete, fetchAdmins, addNewAdmin, deleteApiAdmin, updateApiAdmin, updateApiAccessAdmin } from "../../../reducers/mainAdminReducers/adminsSlice";



const titleRow = ["نام و نام خانوادگی", "نام کاربری", "شماره تماس", "آدرس ایمیل", "عملیات"];


const SystemAdmins = () => {

  const [id1, setId1] = useState(0);
  let navigate = useNavigate();

  const admins = useSelector(selectAllAdmins);
  const admin = useSelector((state) => selectAdminById(state, id1));
  const adminStatus = useSelector(state => state.admins.status);
  const [addRequestStatus, setAddRequestStatus] = useState("idle");
  const dispatch = useDispatch();

  console.log(admins);

  const [initialValues, setInitialValues] = useState({
    fullName: '',
    userName: '',
    password: '',
    passwordAgain: '',
    phoneNumber: '',
    email: '',
  });

  const [accessInitialValues, setAccessInitialValues] = useState({
    allocateAccount_Ability: false,
    userBackup_Ability: false,
    userDeleting_Ability: false,
    userEditing_Ability: false,
  });

  const canSave = [initialValues].every(Boolean) && addRequestStatus === "idle";

  const [showManagementModal, setShowManagementModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const managementModalFunction = async () => {
    await dispatch(updateApiAccessAdmin({
      id: id1,
      allocateAccount_Ability: accessInitialValues.allocateAccount_Ability,
      userBackup_Ability: accessInitialValues.userBackup_Ability,
      userDeleting_Ability: accessInitialValues.userDeleting_Ability,
      userEditing_Ability: accessInitialValues.userEditing_Ability
    })).unwrap();

    await dispatch(fetchAdmins()).unwrap();
    setShowManagementModal(false);
  };
  const warningModalFunction = () => {
    setShowWarningModal(false);
  }

  const handleAddForm = async () => {
    if (canSave) {
      if (initialValues.password === initialValues.passwordAgain) {
        try {
          setAddRequestStatus("pending");
          await dispatch(addNewAdmin({
            fullName: initialValues.fullName,
            userName: initialValues.userName,
            password: initialValues.password,
            phoneNumber: initialValues.phoneNumber,
            email: initialValues.email,

          }));
          setInitialValues({
            fullName: '',
            userName: '',
            password: '',
            passwordAgain: '',
            phoneNumber: '',
            email: '',
          });
          setShowCreateModal(false);
        }
        catch (error) {
          console.error("error error error", error);
        }
        finally {
          setAddRequestStatus("idle");
        }

        // dispatch(adminAdd(initialValues.fullName, initialValues.userName, initialValues.password, initialValues.phoneNumber, initialValues.email));
        // setInitialValues({
        //     fullName: '',
        //     userName: '',
        //     password: '',
        //     passwordAgain: '',
        //     phoneNumber: '',
        //     email: '',
        // });
        // setShowCreateModal(false);
      }
    }
  }

  const handleEditForm = () => {
    if (initialValues.fullName && initialValues.userName && initialValues.phoneNumber && initialValues.email) {
      if (initialValues.password === initialValues.passwordAgain) {
        dispatch(updateApiAdmin({ id: id1, fullName: initialValues.fullName, username: initialValues.userName, password: initialValues.password, phoneNumber: initialValues.phoneNumber, email: initialValues.email }));
        setInitialValues({
          fullName: '',
          userName: '',
          password: '',
          passwordAgain: '',
          phoneNumber: '',
          email: '',
        });
        setShowEditModal(false);
      }
    }
  }

  const handleDelete = () => {
    if (admin) {
      dispatch(deleteApiAdmin(admin.id))
    }
    setShowDeleteModal(false);
  }



  const GetData = () => {
    console.log(555)
    console.log(admin)
    if (id1 != 0) {
      setInitialValues({
        fullName: admin.fullName || '',
        userName: admin.username || '',
        password: admin.password || '',
        passwordAgain: admin.password || '',
        phoneNumber: admin.phoneNumber || '',
        email: admin.email || '',


      });
    }
  }

  const GetAccessData = () => {
    console.log(555)
    console.log(admin)
    if (id1 != 0) {
      setAccessInitialValues({
        allocateAccount_Ability: admin.allocateAccount_Ability || false,
        userBackup_Ability: admin.userBackup_Ability || false,
        userDeleting_Ability: admin.userDeleting_Ability || false,
        userEditing_Ability: admin.userEditing_Ability || false,

      });
    }
  }

  useEffect(() => {
    GetData()
    GetAccessData()
  }, [id1])

  const auth = async () => {
    const cookies = new Cookies();
    var token = cookies.get('token');
    if (!token) {
      navigate("/loginAdmin");
    } else {
      console.log(444)
      console.log(adminStatus)
      if (adminStatus === "idle") {
        dispatch(fetchAdmins());

      }
    }
  };

  useEffect(() => {
    auth()
  }, [adminStatus, dispatch,])





  return (
    <div className="px-5">
      <div className="bg-white rounded-[10px]">
        <div className="px-[15px] py-[13px] w-full flex h800:flex-col h800:items-start justify-between items-center border-b-[0.5px] border-filterGray">
          <div className="flex items-center h800:mb-2">
            <FaUsers fill="#395953" size={'24'} />
            <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">ادمین‌های سامانه</p>
          </div>
          <div className="flex h800:flex-wrap justify-start items-center">
            <div className="w-[175px] h800:mb-2 h-[40px] ml-4">
              <ButtonMain btFunction={() => setShowCreateModal(true)} ><p className="text-[15px] font-IRANYekanExtra">+ تعریف ادمین جدید</p></ButtonMain>
            </div>
            <div className="w-[107px] h-[40px]">
              <ButtonMain btFunction={() => setShowWarningModal(true)} ><p className="text-[15px] font-IRANYekanExtra">گزارش‌گیری</p></ButtonMain>
            </div>
          </div>

        </div>
        <div className="pt-[20px] px-[15px] pb-[100px]">
          <TableMain tableName={'admins'} titleRow={titleRow} list={admins} chek={true}
            setShowManagementModal={setShowManagementModal} setShowEditModal={setShowEditModal} setShowDeleteModal={setShowDeleteModal} setId2={setId1} />
        </div>

      </div>

      {showManagementModal ? <MainModal w={'40%'} title={'مدیریت دسترسی ادمین'} buttonName={'ذخیره'} setShowModal={setShowManagementModal} modalFunction={managementModalFunction}><SystemAdminsManagementModal data={accessInitialValues} setData={setAccessInitialValues} /></MainModal> : null}
      {showEditModal ? <MainModal
        w="40%"
        title="ویرایش ادمین"
        buttonName="ویرایش"
        setShowModal={setShowEditModal}
        modalFunction={() => document.querySelector("form").dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }))}
      >
        <SystemAdminsCreateOrEditModal
          initialValues={initialValues}
          setInitialValues={setInitialValues}
          create={false}
          onSubmit={async (values) => {
            await dispatch(updateApiAdmin({ id: id1, ...values })).unwrap();
            await dispatch(fetchAdmins());
            setShowEditModal(false);
          }}
        />
      </MainModal> : null}
      {showDeleteModal ? <MainModal w={'22%'} title={'حذف ادمین'} buttonName={'حذف'} setShowModal={setShowDeleteModal} modalFunction={handleDelete} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">آیا از حذف ادمین انتخاب شده مطمئن هستید؟</p></div></MainModal> : null}
      {showWarningModal ? <MainModal w={'22%'} title={'هشدار'} setShowModal={setShowWarningModal} modalFunction={warningModalFunction} ><div className="flex justify-center items-center pt-[20px] pb-[28px]"><p className="font-IRANYekanBold text-[15px] text-secondColor">ابتدا حداقل یک ادمین را انتخاب کنید</p></div></MainModal> : null}
      {showCreateModal ? <MainModal
        w="40%"
        title="تعریف ادمین"
        buttonName="ایجاد"
        setShowModal={setShowCreateModal}
        modalFunction={() =>
          document
            .querySelector("form")
            .dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }))
        }
      >
        <SystemAdminsCreateOrEditModal
          initialValues={{
            fullName: "",
            userName: "",
            password: "",
            passwordAgain: "",
            phoneNumber: "",
            email: "",
          }}
          setInitialValues={setInitialValues}
          create={true}
          onSubmit={async (values) => {
            try {
              await dispatch(addNewAdmin(values)).unwrap();
              await dispatch(fetchAdmins());
              setShowCreateModal(false);
            } catch (err) {
              // Try to display a readable message
              console.error("Failed to create admin:", err);

              // If it's an object, show its fields
              const errorMessage =
                err?.message ||
                err?.error ||
                JSON.stringify(err, null, 2);

              alert(`Error: ${errorMessage}`);
            }
          }}
        />
      </MainModal> : null}

    </div>
  )
}

export default SystemAdmins;
