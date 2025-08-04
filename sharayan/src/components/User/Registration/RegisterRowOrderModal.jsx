const RegisterRowOrderModal = (props) => {
    return(
        <div className="px-[20px] pb-[24px] pt-[26px]">
            <div className="flex justify-between items-center mb-5">
                <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                <input className="w-[15px] h-[15px] ml-[15px]" type="radio" name="IsMa" value="true" />
                ماهیانه 
                </label>
                <div><p className="font-IRANYekanBold text-[15px]">125000 تومان</p></div> 
            </div>
            <div className="flex justify-between items-center mb-5">
                <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                <input className="w-[15px] h-[15px] ml-[15px]" type="radio" name="IsMa" value="true" />
                سه ماهه 
                </label>
                <div><p className="font-IRANYekanBold text-[15px]">225000 تومان</p></div> 
            </div>
            <div className="flex justify-between items-center">
                <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                <input className="w-[15px] h-[15px] ml-[15px]" type="radio" name="IsMa" value="true" />
                سالیانه 
                </label>
                <div className="flex flex-col items-end">
                    <div className="flex -mb-[5px]">
                        <div className="w-[29px] h-[17px] bg-redBg rounded-[50px] flex items-center justify-center ml-[3px]"><p className="text-[12px] font-IRANYekanBold text-white">20%</p></div>
                        <p className="text-gray2 text-[14px] line-through font-IRANYekanBold">225000 تومان</p>
                    </div>
                    <p className="font-IRANYekanBold text-[15px]">225000 تومان</p>
                </div> 
            </div>
        </div>
    )
}

export default RegisterRowOrderModal;