import { InputWithIcon } from "../../General";
import { FaBuilding, FaEnvelope, FaMobileAlt, FaLock, FaUser } from "react-icons/fa";
import { ButtonMain, MainModal } from "../../../components"
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { fetchUsers, selectUserByEmail } from "../../../reducers/mainAdminReducers/usersSlice";
import { useState, useEffect } from "react";
import Cookies from "universal-cookie";
const UserDetail = () => {
    const [showModal, setShowModal] = useState(false);

    // const [email1, setEmail1] = useState("");
    const [showPasswordModal, setShowPasswordModal] = useState(false);

    const dispatch = useDispatch();
    const cookies = new Cookies();
    const email1 = cookies.get("email");

    // kick off loading users when component mounts
    const status = useSelector((state) => state.users.status);
    useEffect(() => {
        if (status === "idle") {
            dispatch(fetchUsers());
        }
    }, [status, dispatch]);

    const user = useSelector((state) => selectUserByEmail(state, email1));

    console.log("cookie email:", email1);
    console.log("user found:", user);

    const openModal = () => {
        setShowModal(true)

    }
    const openPasswordModal = () => {
        setShowPasswordModal(true)

    }
    return (

        <>
            <div className="grid grid-cols-3 sm:grid-cols-1 gap-4">
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label="نام و نام خانوادگی"
                        icon={<FaUser />}
                        iconColor="#ced6e3"
                        type="text"
                        placeholder="آرمان مسلمی"

                    />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label="تغییر آدرس ایمیل"
                        icon={<FaEnvelope />}
                        iconColor="#ced6e3"
                        type="email"
                        value={user?.email || ""}   // <-- safe
                        placeholder="info@yahoo.com"

                    />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label="تغییر شماره تماس"
                        icon={<FaMobileAlt />}
                        iconColor="#ced6e3"
                        type="number"
                        placeholder="09120760632"

                    />
                </div>
                <div className="col-span-1 mt-2">
                    <InputWithIcon
                        label="تغییر نام شرکت"
                        icon={<FaBuilding />}
                        iconColor="#ced6e3"
                        type="text"
                        placeholder="شرکت توسعه هوشمند ورنا ایرانیان"

                    />
                </div>

            </div>
            <div className="flex items-center justify-end">
                <div className="w-[135px] sm:w-full h-[40px]  mt-5 sm:mt-9 ml-4">
                    <ButtonMain btFunction={openPasswordModal}>
                        تغییر رمزعبور
                    </ButtonMain>
                </div>
                {
                    showPasswordModal && (
                        <MainModal
                            w={"22%"}
                            title={"تغییر رمزعبور"}
                            setShowModal={setShowPasswordModal}
                            buttonName={null}>
                            <div className="border-t border-t-bgGray mt-2">

                                <div className="text-right mb-2 mt-4">
                                    <InputWithIcon
                                        label="رمزعبور جدید"
                                        icon={<FaLock />}
                                        iconColor="#ced6e3"
                                        type="password"
                                        placeholder="12@Nm@09"

                                    />
                                </div>


                                <div className="text-right my-2">
                                    <InputWithIcon
                                        label="تکرار رمزعبور جدید"
                                        icon={<FaLock />}
                                        iconColor="#ced6e3"
                                        type="password"
                                        placeholder="12@NM@09"

                                    />
                                </div>


                                <div className="flex justify-center space-x-4">
                                    <button
                                        onClick={() => setShowPasswordModal(false)}
                                        className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                                        ذخیره
                                    </button>

                                </div>
                            </div>
                        </MainModal>
                    )
                }
                <div className="w-[135px] sm:w-full h-[40px]   mt-5 sm:mt-9">
                    <ButtonMain btFunction={openModal}>
                        ذخیره
                    </ButtonMain>
                </div>
                {
                    showModal && (
                        <MainModal
                            w={"22%"}
                            title={""}
                            setShowModal={setShowModal}
                            buttonName={null}>
                            <div className="text-center">
                                <p className="text-center text-black font-IRANYekanMedium my-4">
                                    تغییرات شما با موفقیت ذخیره شد !
                                </p>

                                <div className="flex justify-center space-x-4">
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                                        ادامه
                                    </button>

                                </div>
                            </div>
                        </MainModal>
                    )
                }
            </div>
        </>
    )
}

export default UserDetail;