import Logo from "../../../assets/icon/User/Logo"
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { Link, useNavigate } from 'react-router-dom'
import {ButtonMain} from "../../../components"

const Navbar = () => {

    function classNames(...classes) {
        return classes.filter(Boolean).join(' ')
      }
let navigate=useNavigate();

    return(
        <div className="h-[100px] px-[50px] py-[24px] flex justify-between items-center shadow-navbar">
            <div className="flex justify-start items-center">
                <Link to={"/"}><Logo color={'#2E3F59'}  width="80px" /></Link>
                <div className="flex justify-start items-center mr-10">
            <Menu as="div" className="relative inline-block text-left ml-11">
      <div>
        <Link   to={"/"} 
        className="inline-flex w-full justify-center items-center test  font-IRANYekanBold text-textColor  text-[20px] ">
         
         صفحه اصلی
         
       </Link> 
       
      </div>

    
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11">
      <div>
        <MenuButton 
        className="inline-flex w-full justify-center items-center test font-IRANYekanBold text-textColor text-[20px]">
     
     خدمات 
      
          {/* <ChevronDownIcon  className={`mt-1 h-5 w-5 text-white`} /> */}
          
        </MenuButton>
      </div>

      <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-sm bg-mainColor2 shadow-lg ring-1 ring-black ring-opacity-5 transition data-[closed]:scale-95 focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
      >
        <div className="py-3 flex flex-col justify-center items-start">
        <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
          
                    قیمت دلار
               
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
                  قیمت طلا
            
            
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
                  قیمت سکه
     
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
                 قیمت یورو
         
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
          
                  قیمت بیت کوین
            
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
                 قیمت درهم امارات
            
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
     
              قیمت لیر ترکیه
        
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
            قیمت یوان چین
            
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
              قیمت دینار عراق
            
              </Link>
            )}
          </MenuItem>
       
        </div>
      </MenuItems>
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11">
      <div>
        <Link to={"/weblog"} 
        className="inline-flex w-full test justify-center text-textColor  font-IRANYekanBold text-[20px]">
      
      وبلاگ
   
        
        </Link>
      </div>

    
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11">
      <div>
      <Link to={"/contactUs"} 
        className="text-textColor test font-IRANYekanBold text-[20px] inline-flex w-full justify-center items-center  ">
         تماس با ما  
   
         
        </Link>
      </div>

    
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11">
      <div>
        <Link to={"/aboutUs"}  
        className="text-textColor test font-IRANYekanBold text-[20px] inline-flex w-full justify-center  items-center ">
          درباره ما 
       
         
        </Link>
      </div>

   
            </Menu>
                

                </div>
                <a href="" className="text-[25px] font-IRANYekanExtra text-mainColor mr-2 border-b-[2px] border-mainColor border-dashed">نسخه دمو</a>
            </div>
            <div className="flex justify-start items-center">
                <a   className="w-[120px] h-[40px] ml-2"><ButtonMain btFunction={()=>navigate("registration")} color={'secondColor'}>ثبت نام</ButtonMain></a>
                <div className="w-[120px] h-[40px]"><ButtonMain>ورود</ButtonMain></div>
            </div>
        </div>
    )
}

export default Navbar;