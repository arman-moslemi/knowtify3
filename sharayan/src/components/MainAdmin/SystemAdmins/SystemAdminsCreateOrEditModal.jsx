import {InputWithIcon} from "../../../components"

const SystemAdminsCreateOrEditModal = ({initialValues,setInitialValues,create}) => {
    return(
        <div className="pt-[24px] pb-[30px] flex flex-wrap">
            <div className="w-[49%] ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">نام و نام خانوادگی</p>
                {create?
                <InputWithIcon onChange={(e)=>setInitialValues({...initialValues,fullName:e.target.value})} placeholder={"نام و نام خانوادگی"}/>
                :
                <InputWithIcon value={initialValues.fullName} onChange={(e)=>setInitialValues({...initialValues,fullName:e.target.value})} />
                }
            </div>
            <div className="w-[49%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">نام کاربری</p>
                {create?
                <InputWithIcon onChange={(e)=>setInitialValues({...initialValues,userName:e.target.value})} placeholder={"نام کاربری"}/>
                :
                <InputWithIcon value={initialValues.userName} onChange={(e)=>setInitialValues({...initialValues,userName:e.target.value})} />
                }
            </div>
            <div className="w-[49%] ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">شماره تماس</p>
                {create?
                <InputWithIcon onChange={(e)=>setInitialValues({...initialValues,phoneNumber:e.target.value})} placeholder={"شماره تماس"}/>
                :
                <InputWithIcon value={initialValues.phoneNumber} onChange={(e)=>setInitialValues({...initialValues,phoneNumber:e.target.value})} />
                }
            </div>
            <div className="w-[49%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">آدرس ایمیل</p>
                {create?
                <InputWithIcon onChange={(e)=>setInitialValues({...initialValues,email:e.target.value})} placeholder={"آدرس ایمیل"}/>
                :
                <InputWithIcon value={initialValues.email} onChange={(e)=>setInitialValues({...initialValues,email:e.target.value})} />
                }
            </div>
            <div className="w-[49%] ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">رمز عبور</p>
                {create?
                <InputWithIcon onChange={(e)=>setInitialValues({...initialValues,password:e.target.value})} placeholder={"رمز عبور"} type={"password"}/>
                :
                <InputWithIcon value={initialValues.password} onChange={(e)=>setInitialValues({...initialValues,password:e.target.value})} type={"password"}/>
                }   
            </div>
            <div className="w-[49%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">تکرار رمز عبور</p>
                {create?
                <InputWithIcon onChange={(e)=>setInitialValues({...initialValues,passwordAgain:e.target.value})} placeholder={"تکرار رمز عبور"} type={"password"}/>
                :
                <InputWithIcon value={initialValues.passwordAgain} onChange={(e)=>setInitialValues({...initialValues,passwordAgain:e.target.value})} type={"password"}/>
                }
            </div>
            
        </div>
    )
}

export default SystemAdminsCreateOrEditModal;