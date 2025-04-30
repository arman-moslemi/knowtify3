

const SystemAdminsManagementModal = (props) => {
    return(
        <div className="pt-[30px] pb-[70px]">
            <div className="w-full pb-[28px] pl-[28px] c550:pl-0 flex justify-between items-center">
                <p className="font-IRANYekanBold text-[15px] xs:text-[13px] text-secondColor">امکان ویرایش اطلاعات کاربر</p>
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[41px] c550:ml-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="ab" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="ab" value="false" />
                    خیر
                    </label>
                    </div>
            </div>
            <div className="w-full pb-[28px] pl-[28px] c550:pl-0 flex justify-between items-center">
                <p className="font-IRANYekanBold text-[15px] xs:text-[13px] text-secondColor">امکان حذف کاربر</p>
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[41px] c550:ml-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="ab" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="ab" value="false" />
                    خیر
                    </label>
                    </div>
            </div>
            <div className="w-full pb-[28px] pl-[28px] c550:pl-0 flex justify-between items-center">
                <p className="font-IRANYekanBold text-[15px] xs:text-[13px] text-secondColor">امکان تخصیص اشتراک به کاربر</p>
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[41px] c550:ml-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="ab" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="ab" value="false" />
                    خیر
                    </label>
                    </div>
            </div>
            <div className="w-full pb-[28px] pl-[28px] c550:pl-0 flex justify-between items-center">
                <p className="font-IRANYekanBold text-[15px] xs:text-[13px] text-secondColor">امکان پشتیبان گیری از اطلاعات کاربران</p>
                <div className="flex items-center justify-center">
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[41px] c550:ml-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="ab" value="true" />
                    بله
                    </label> 
                    <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input className="w-[15px] h-[15px] ml-[5px]" type="radio" name="ab" value="false" />
                    خیر
                    </label>
                    </div>
            </div>
        </div>
    )
}

export default SystemAdminsManagementModal;