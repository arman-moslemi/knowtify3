import Logo from "../../../assets/icon/User/Logo"
import MenuIcon from "../../../assets/icon/mainPage/MenuIcon"
import Cross from "../../../assets/icon/User/Cross"
import { useState } from "react"
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { Link, useNavigate } from 'react-router-dom'
import {ButtonMain} from "../../../components"
import WhiteLogo from "../../../assets/img/knowtifyLogo.png";

const Navbar = () => {

  const [showBox,
    setShowBox] = useState(false);

    function classNames(...classes) {
        return classes.filter(Boolean).join(' ')
      }
let navigate=useNavigate();

    return(
      <>
        <div className="h-[100px] px-[50px]  py-[24px] flex lg:hidden justify-between items-center shadow-navbar">
            <div className="flex justify-start items-center">
                <Link to={"/"}>
                    <img
                                    src={WhiteLogo}
                                  width="100px" />
                {/* <Logo color={'#2E3F59'}  width="80px" /> */}
                </Link>
                <div className="flex justify-start items-center mr-10">
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8">
      <div>
        <Link   to={"/"} 
        className="inline-flex w-full justify-center items-center test  font-IRANYekanBold text-textColor  text-[16px] xl:text-[17px] ">
         
         صفحه اصلی
         
       </Link> 
       
      </div>

    
            </Menu>
            {/* <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8"> */}
      {/* <div>
        <MenuButton 
        className="inline-flex w-full justify-center items-center test font-IRANYekanBold text-textColor text-[16px] xl:text-[17px]">
     
     خدمات 
      
          {/* <ChevronDownIcon  className={`mt-1 h-5 w-5 text-white`} />
          
        </MenuButton>
      </div> */}

      {/* <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-sm bg-secondColor shadow-lg ring-1 ring-black ring-opacity-5 transition data-[closed]:scale-95 focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
      >
        <div className="py-3 flex flex-col justify-center items-start">
        <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
          
                     خدمات
               
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
                   خدمات
            
            
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
                   خدمات
     
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
                 خدمات 
         
              </Link>
            )}
          </MenuItem>
          
          
          
          
          
       
        </div>
      </MenuItems>
            </Menu> */}
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8">
      <div>
        <Link to={"/weblog"} 
        className="inline-flex w-full test justify-center text-textColor  font-IRANYekanBold text-[16px] xl:text-[17px]">
      
      وبلاگ
   
        
        </Link>
      </div>

    
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8">
      <div>
      <Link to={"/contactUs"} 
        className="text-textColor test font-IRANYekanBold text-[16px] inline-flex w-full justify-center items-center xl:text-[17px] ">
         تماس با ما  
   
         
        </Link>
      </div>

    
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8">
      <div>
        <Link to={"/aboutUs"}  
        className="text-textColor test font-IRANYekanBold text-[16px] inline-flex w-full justify-center  items-center xl:text-[17px]">
          درباره ما 
       
         
        </Link>
      </div>

   
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8">
      <div>
        <Link to={"/registration"}  
        className="text-textColor test font-IRANYekanBold text-[16px] inline-flex w-full justify-center  items-center xl:text-[17px]">
          تعرفه‌ها
       
         
        </Link>
      </div>

   
            </Menu>

                </div>
                <a href="" className="text-[18px] xl:text-[20px] font-IRANYekanExtra text-mainColor mr-2 xl:mr-0 border-b-[2px] border-mainColor border-dashed">نسخه دمو</a>
            </div>
            <div className="flex justify-start items-center">
                <a   className="w-[120px] xl:w-[100px] h-[40px] ml-2"><ButtonMain btFunction={()=>navigate("registration")} color={'secondColor'}>ثبت نام</ButtonMain></a>
                <div className="w-[120px] xl:w-[90px] h-[40px]"><ButtonMain btFunction={()=>navigate("login")} >ورود</ButtonMain></div>
            </div>
        </div>
        <div className="h-[100px] px-[50px] md:px-4 py-[24px] hidden lg:flex justify-between items-center shadow-navbar">
            <div className="flex justify-start items-center">
                <Link to={"/"}><img src={WhiteLogo} alt="" className="w-[80px]"/></Link>
            </div>
            <div className="flex justify-start items-center">
                <a   className="w-[120px] xl:w-[100px] xl:md:w-[70px] h-[40px] ml-2"><ButtonMain text={'15px'} btFunction={()=>navigate("registration")} color={'secondColor'}>ثبت نام</ButtonMain></a>
                <div className="w-[120px] xl:w-[90px] xl:md:w-[60px] h-[40px]"><ButtonMain text={'15px'} btFunction={()=>navigate("login")} >ورود</ButtonMain></div>
                <div className="cursor-pointer mr-6 md:mr-2" onClick={() => setShowBox(!showBox)}>
                <MenuIcon/>
                </div>
            </div>

            
        </div>


        {
        showBox
            ? <div className="customLink">
                    <div
                        className="bg-secondColor w-[90%] h-full z-50  right-0 px-8 py-10 top-0 fixed">
                        <div className="flex justify-between items-center mb-4">
                            <div>
                            <Link to={"/"}><img src={WhiteLogo} alt=""/></Link>
                            </div>
                            <div>
                                <button className="crossBtn" onClick={() => setShowBox(!showBox)}>
                                    <Cross/>
                                </button>
                            </div>
                        </div>
                        <div className="flex flex-col justify-start items-start">
                        <div className="flex flex-col justify-start items-start mt-5">
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8 mt-4">
      <div>
        <Link   to={"/"} 
        className="inline-flex w-full justify-center items-center test  font-IRANYekanBold text-white  text-[20px] xl:text-[17px] ">
         
         صفحه اصلی
         
       </Link> 
       
      </div>

    
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8 mt-4">
      <div>
        <MenuButton 
        className="inline-flex w-full justify-center items-center test font-IRANYekanBold text-white text-[20px] xl:text-[17px]">
     
     خدمات 
      
          {/* <ChevronDownIcon  className={`mt-1 h-5 w-5 text-white`} /> */}
          
        </MenuButton>
      </div>

      <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-sm bg-secondColor shadow-lg ring-1 ring-black ring-opacity-5 transition data-[closed]:scale-95 focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
      >
        <div className="py-3 flex flex-col justify-center items-start">
        <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
          
                     خدمات
               
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
                   خدمات
            
            
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
                   خدمات
     
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                to={"/single"}
                className={classNames(focus ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'block px-4 py-2 text-sm text-white font-IRANYekanNormal text-[16px] xl:text-[10px] test')}
              >
                 خدمات 
         
              </Link>
            )}
          </MenuItem>
          
          
          
          
          
       
        </div>
      </MenuItems>
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8 mt-4">
      <div>
        <Link to={"/weblog"} 
        className="inline-flex w-full test justify-center text-white  font-IRANYekanBold text-[20px] xl:text-[17px]">
      
      وبلاگ
   
        
        </Link>
      </div>

    
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8 mt-4">
      <div>
      <Link to={"/contactUs"} 
        className="text-white test font-IRANYekanBold text-[20px] inline-flex w-full justify-center items-center xl:text-[17px] ">
         تماس با ما  
   
         
        </Link>
      </div>

    
            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8 mt-4">
      <div>
        <Link to={"/aboutUs"}  
        className="text-white test font-IRANYekanBold text-[20px] inline-flex w-full justify-center  items-center xl:text-[17px]">
          درباره ما 
       
         
        </Link>
      </div>

   
            </Menu>
                

                </div>
                <a href="" className="text-[25px] xl:text-[20px] font-IRANYekanExtra text-mainColor mt-5 mr-2 xl:mr-0 border-b-[2px] border-mainColor border-dashed">نسخه دمو</a>
                        </div>

                    </div>
                </div>
            : null
    }
        

      </>
      
    )
}

export default Navbar;