import Earth from "../../assets/img/earth.jpg"
import { InputWithIcon} from "../General";
import { useState } from "react";
import ButtonMain from "../General/ButtonMain";
import { ImSpinner8 } from "react-icons/im"; // آیکون اسپینر
const Setup = () =>{
const [name,setName] = useState("");
const [loading, setLoading] = useState(false);
    return(
        <>
        <div className="bg-white rounded-md w-[60%] mx-auto p-[40px] mt-[40px] flex items-center justify-between">
           <div className="w-1/2">
           <form>
           <InputWithIcon
            label="نام پروژه"
            placeholder="نام پروژه را بنویسید"
            type="text"
            value={name}
            maxLength={6}
            width="400px"
            marginBlock="30px" 
          />
          <InputWithIcon
            label="کلمات کلیدی خود را بنویسید"
            placeholder="کلمات کلیدی را بنویسید"
            type="text"
            value={name}
            maxLength={6}
            width="400px"
            marginBlock="30px"
            helperText="بعد از هر کلمه برای جداسازی کلمات، از ویرگول استفاده کنید."
          />
           
         <div className="w-[120px] h-[35px] ">
         <ButtonMain type="submit" disabled={loading} text={"15px"}>
            {loading ? <ImSpinner8 className="animate-spin" size={16} /> : "ایجاد پروژه"}
          </ButtonMain>
         </div>
           </form>
        </div>
           
            <div className="w-1/2">
            <img src={Earth} style={{width:'100%'}}/>
            </div>
        </div>
        </>
    )
}
export default Setup;