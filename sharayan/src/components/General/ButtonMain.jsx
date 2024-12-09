const ButtonMain = (props) => {
    return(
        <button onClick={()=>props.btFunction()} className={`w-full h-full ${props.color === 'secondColor' ? "bg-secondColor" : props.color === 'white' ? "bg-white" : "bg-mainColor" } ${props.rounded === '10px' ? "rounded-[10px]" : "rounded-[5px]"} shadow-button-yellow`}>
            <p className={`text-white ${props.text === '15px' ? "text-[15px]" : props.text === '14px' ? "text-[14px]" : props.text === '12px' ? "text-[12px]" : "text-[20px]"} font-IRANYekanBold`}>{props.children}</p>
        </button>
    )
}

export default ButtonMain;