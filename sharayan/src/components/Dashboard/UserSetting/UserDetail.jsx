import { InputWithIcon } from "../../General";
import { FaBuilding,FaEnvelope,FaMobileAlt,FaLock } from "react-icons/fa";
import {ButtonMain,MainModal} from "../../../components"
import { useState } from "react";
const UserDetail = () =>{
    const [showModal,setShowModal] = useState(false);
    const openModal =() =>{
        setShowModal(true)
    
    }
    return (

        <>
         <div className="grid grid-cols-3 sm:grid-cols-1 gap-4">
            <div className="col-span-1 mt-2">
                <InputWithIcon
                    label="تغییر آدرس ایمیل"
                    icon={<FaEnvelope/>}
                    iconColor="#ced6e3"
                    type="email"
                    placeholder="info@yahoo.com"

                />
            </div>
            <div className="col-span-1 mt-2">
                <InputWithIcon
                    label="تغییر شماره تماس"
                    icon={<FaMobileAlt/>}
                    iconColor="#ced6e3"
                    type="number"
                    placeholder="09120760632"
                    
                />
            </div>
            <div className="col-span-1 mt-2">
                <InputWithIcon
                    label="تغییر نام شرکت"
                    icon={<FaBuilding/>}
                    iconColor="#ced6e3"
                    type="text"
                    placeholder="شرکت توسعه هوشمند ورنا ایرانیان"
                    
                />
            </div>
            <div className="col-span-1 mt-2">
                <InputWithIcon
                    label="تغییر رمز عبور"
                    icon={<FaLock/>}
                    iconColor="#ced6e3"
                    type="password"
                    placeholder="12@Nm@09"
                    
                />
            </div>
            <div className="col-span-1 mt-2">
                <InputWithIcon
                    label="تکرار رمز عبور"
                    icon={<FaLock/>}
                    iconColor="#ced6e3"
                    type="password"
                    placeholder="12@NM@09"
                    
                />
            </div>
         </div>
         <div className="w-[135px] sm:w-full h-[40px] mr-auto  mt-5 sm:mt-9">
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
        </>
    )
}

export default UserDetail;