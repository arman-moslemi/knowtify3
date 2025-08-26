const ButtonMain = (props) => {
    return(
         
        <button onClick={props.btFunction} className={`w-full h-full ${props.color === 'secondColor' ? "bg-secondColor shadow-greenShadow" : props.color === 'red' ? "bg-bgDarkRed shadow-redShadow" : props.color === 'white' ? "bg-white" : props.color === 'yellow-none' ? "bg-mainColor" : "bg-mainColor shadow-button-yellow" } ${props.rounded === '10px' ? "rounded-[10px]" : "rounded-[5px]"} hover:bg-Orange2`}>
            <p className={`text-white ${props.text === '15px' ? "text-[15px]" : props.text === '14px' ? "text-[14px]" : props.text === '12px' ? "text-[12px]" : "text-[15px]"} font-IRANYekanBold`}>{props.children}</p>
        </button>
        
    )
}

export default ButtonMain;