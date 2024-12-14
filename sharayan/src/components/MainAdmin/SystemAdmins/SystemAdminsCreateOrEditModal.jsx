import {InputWithIcon} from "../../../components"

const SystemAdminsCreateOrEditModal = (props) => {
    return(
        <div className="pt-[24px] pb-[30px] flex flex-wrap">
            <div className="w-[49%] ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">نام و نام خانوادگی</p>
                <InputWithIcon placeholder={"نام و نام خانوادگی"}/>
            </div>
            <div className="w-[49%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">نام کاربری</p>
                <InputWithIcon placeholder={"نام کاربری"}/>
            </div>
            <div className="w-[49%] ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">شماره تماس</p>
                <InputWithIcon placeholder={"شماره تماس"}/>
            </div>
            <div className="w-[49%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">آدرس ایمیل</p>
                <InputWithIcon placeholder={"آدرس ایمیل"}/>
            </div>
            <div className="w-[49%] ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">رمز عبور</p>
                <InputWithIcon placeholder={"رمز عبور"}/>
            </div>
            <div className="w-[49%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">تکرار رمز عبور</p>
                <InputWithIcon placeholder={"تکرار رمز عبور"}/>
            </div>
            
        </div>
    )
}

export default SystemAdminsCreateOrEditModal;