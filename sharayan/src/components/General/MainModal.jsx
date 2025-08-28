import Cross from "../../assets/icon/User/Cross";
import {ButtonMain} from "../../components";

const MainModal = (props) => {
    return(
        <>
          <div
            className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none"
          >
            <div className={`relative ${props.w === '22%' ? "w-[28%] minxl:w-[40%] h800:w-[60%] c550:w-[92%]" : props.w === '40%' ? "w-[40%] xl:w-[70%] xl:md:w-[96%]" :props.w ==='90%'? "w-[90%] xl:md:w-[96%]" :props.w ==='60%' ? "w-[60%]": "w-[30%]" }  my-5 mx-auto `}>

              <div className="border-0 rounded-[20px] p-[25px] shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                 <div className="flex justify-between items-center">
                    <p className="text-[15px] font-IRANYekanExtra ">{props.title}</p>
                    <button onClick={() => props.setShowModal(false)}><Cross/></button>
                 </div>
                 <div>{props.children}</div>
                 {props.buttonName ?
                 <div className="flex justify-center">
                    
                    <div className={` h-[33px] ${props.buttonName === 'خرید اشتراک' ? "w-[126px]" : props.buttonName === 'ثبت درخواست' ? "w-[144px]" : "w-[72px]"} `}>
                      {props.buttonName === "حذف" ?
                      <ButtonMain btFunction={props.modalFunction} color={'red'} text={"15px"}>{props.buttonName}</ButtonMain>
                    :
                      <ButtonMain btFunction={props.modalFunction} text={"15px"}>{props.buttonName}</ButtonMain>
                    }
                      </div>
                    <button onClick={() => props.setShowModal(false)} className="w-[72px] h-[33px] flex justify-center items-center"><p className="font-IRANYekanBold text-[15px]">بستن</p></button>
                    
                 </div>
                 :
                 null
                 }
              </div>
            </div>
          </div>
          <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
</>
    )
}

export default MainModal;