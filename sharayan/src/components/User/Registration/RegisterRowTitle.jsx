const RegisterRowTitle = (props) => {
    return(
        <div className="flex justify-start items-center pb-[33px]">
            <div className="w-[19px] h-[7px] bg-mainColor rounded-[50px] shadow-small"></div>
            <div className="w-[7px] h-[7px] bg-mainColor rounded-full shadow-small mr-[2px] ml-[13px]"></div>
            <p className="font-IRANYekanExtra text-[17px] leading-5">{props.children}</p>
        </div>
    )
}

export default RegisterRowTitle;