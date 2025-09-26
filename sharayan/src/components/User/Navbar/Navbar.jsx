import Logo from "../../../assets/img/knowtifyLogo.png"
import MenuIcon from "../../../assets/icon/mainPage/MenuIcon"
import Cross from "../../../assets/icon/User/Cross"
import { useState } from "react"
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { Link, useNavigate, NavLink } from 'react-router-dom'
import { ButtonMain } from "../../../components"
import WhiteLogo from "../../../assets/img/knowtifyWhite.png";
import { useTranslation } from "react-i18next"
const Navbar = () => {
  const { t, i18n } = useTranslation("navbar");
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";

  const [showBox,
    setShowBox] = useState(false);

  function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
  }
  let navigate = useNavigate();

  return (
    <>
      <div dir={dir} className="h-[100px] px-[50px]  py-[24px] flex lg:hidden justify-between items-center shadow-navbar">
        <div className="flex justify-start items-center">
          <Link to={"/"}>
            <img
              alt={t('brandAlt')}
              src={Logo}
              width="120px" />
            {/* <Logo color={'#2E3F59'}  width="80px" /> */}
          </Link>
          <div className="flex justify-start items-center mr-10">
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8">
              <div>
                <NavLink to={"/"}
                  end
                  className={({ isActive }) =>
                    `inline-flex w-full justify-center items-center test ${isFA ? "font-IRANYekanBold text-[16px]" : "font-EnglishFont text-[20px]"
                    } ${isActive ? "text-mainColor border-b-2 border-mainColor" : "text-textColor"} xl:text-[17px]`
                  }>

                  {t('label1')}

                </NavLink>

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
            {/* <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8">
              <div>
                <NavLink to={"/weblog"} end
                  className={({ isActive }) =>
                    `inline-flex w-full justify-center items-center test ${isFA ? "font-IRANYekanBold text-[16px]" : "font-EnglishFont text-[20px]"
                    } ${isActive ? "text-mainColor border-b-2 border-mainColor" : "text-textColor"} xl:text-[17px]`
                  }
                >

                  {t('label2')}


                </NavLink>
              </div>


            </Menu> */}
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8">
              <div>
                <NavLink to={"/contactUs"} end
                  className={({ isActive }) =>
                    `inline-flex w-full justify-center items-center test ${isFA ? "font-IRANYekanBold text-[16px]" : "font-EnglishFont text-[20px]"
                    } ${isActive ? "text-mainColor border-b-2 border-mainColor" : "text-textColor"} xl:text-[17px]`
                  }
                >
                  {t('label3')}


                </NavLink>
              </div>


            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8">
              <div>
                <NavLink to={"/aboutUs"}
                  className={({ isActive }) =>
                    `inline-flex w-full justify-center items-center test ${isFA ? "font-IRANYekanBold text-[16px]" : "font-EnglishFont text-[20px]"
                    } ${isActive ? "text-mainColor border-b-2 border-mainColor" : "text-textColor"} xl:text-[17px]`
                  }>
                  {t('label4')}


                </NavLink>
              </div>


            </Menu>
            <Menu as="div" className="relative inline-block text-left ml-11 xl:ml-8">
              <div>
                <NavLink to={"/registration"}
                  className={({ isActive }) =>
                    `inline-flex w-full justify-center items-center test ${isFA ? "font-IRANYekanBold text-[16px]" : "font-EnglishFont text-[20px]"
                    } ${isActive ? "text-mainColor border-b-2 border-mainColor" : "text-textColor"} xl:text-[17px]`
                  }>
                  {t('label5')}


                </NavLink>
              </div>


            </Menu>

          </div>
          <a href="/signup" className={` xl:text-[20px] ${isFA ? "font-IRANYekanExtra text-[18px]" : "font-EnglishFont font-bold text-[20px]"} text-mainColor mr-2 xl:mr-0 border-b-[2px] border-mainColor border-dashed`}>{t('cta.demo')}</a>
        </div>
        <div className="flex justify-start items-center">
          <a className={`w-[120px] xl:w-[100px] h-[40px] ${isFA ? "ml-2" : "mr-2"}`}><ButtonMain btFunction={() => navigate("signup")} color={'secondColor'}>{t('cta.signup')}</ButtonMain></a>
          <div className="w-[120px] xl:w-[90px] h-[40px]"><ButtonMain btFunction={() => navigate("login")} >{t('cta.login')}</ButtonMain></div>
        </div>
      </div>
      <div className="h-[100px] px-[50px] md:px-4 py-[24px] hidden lg:flex justify-between items-center shadow-navbar">
        <div className="flex justify-start items-center">
          <Link to={"/"}><img src={Logo} alt="" className="w-[80px]" /></Link>
        </div>
        <div className="flex justify-start items-center">
          <a className="w-[120px] xl:w-[100px] xl:md:w-[70px] h-[40px] ml-2"><ButtonMain text={'15px'} btFunction={() => navigate("signup")} color={'secondColor'}>{t('cta.signup')}</ButtonMain></a>
          <div className="w-[120px] xl:w-[90px] xl:md:w-[60px] h-[40px]"><ButtonMain text={'15px'} btFunction={() => navigate("login")} >{t('cta.login')}</ButtonMain></div>
          <div className="cursor-pointer mr-6 md:mr-2" onClick={() => setShowBox(!showBox)}>
            <MenuIcon />
          </div>
        </div>


      </div>


      {
        showBox
          ? <div dir={dir} className="customLink">
            <div
              className={`bg-secondColor w-[90%] h-full z-50  ${isFA ? "right-0" : "left-0"} px-8 py-10 top-0 fixed`}>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <Link to={"/"}><img src={WhiteLogo} alt="" className="w-[60%]" /></Link>
                </div>
                <div>
                  <button className="crossBtn" onClick={() => setShowBox(!showBox)}>
                    <Cross />
                  </button>
                </div>
              </div>
              <div className={`flex flex-col justify-start items-start`}>
                <div className="flex flex-col justify-start items-start mt-5">
                  <Menu as="div" className={`relative inline-block text-left ${isFA ? "ml-11 xl:ml-8" : "ml-0 xl:ml-0"}  mt-4`}>
                    <div>
                      <NavLink to={"/"}
                        className={({ isActive }) =>
                          `inline-flex w-full justify-center items-center font-IRANYekanBold text-[20px] xl:text-[17px] ${isActive ? "text-mainColor border-b-2 border-mainColor" : "text-white"
                          }`
                        }>

                        {t('label1')}

                      </NavLink>

                    </div>


                  </Menu>
                  {/* <Menu as="div" className={`relative inline-block text-left ${isFA ? "ml-11 xl:ml-8" : "ml-0 xl:ml-0"}  mt-4`}>
                    <div>
                      <MenuButton
                        className="inline-flex w-full justify-center items-center test font-IRANYekanBold text-white text-[20px] xl:text-[17px]">

                        {t('label2')}


                      </MenuButton>
                    </div>


                  </Menu> */}

                  <Menu as="div" className={`relative inline-block text-left ${isFA ? "ml-11 xl:ml-8" : "ml-0 xl:ml-0"}  mt-4`}>
                    <div>
                      <NavLink to={"/contactUs"}
                        className={({ isActive }) =>
                          `inline-flex w-full justify-center items-center font-IRANYekanBold text-[20px] xl:text-[17px] ${isActive ? "text-mainColor border-b-2 border-mainColor" : "text-white"
                          }`
                        }>
                        {t('label3')}


                      </NavLink>
                    </div>


                  </Menu>
                  <Menu as="div" className={`relative inline-block text-left ${isFA ? "ml-11 xl:ml-8" : "ml-0 xl:ml-0"}  mt-4`}>
                    <div>
                      <NavLink to={"/aboutUs"}
                        className={({ isActive }) =>
                          `inline-flex w-full justify-center items-center font-IRANYekanBold text-[20px] xl:text-[17px] ${isActive ? "text-mainColor border-b-2 border-mainColor" : "text-white"
                          }`
                        }>
                        {t('label4')}


                      </NavLink>
                    </div>


                  </Menu>
                  <Menu as="div" className={`relative inline-block text-left ${isFA ? "ml-11 xl:ml-8" : "ml-0 xl:ml-0"}  mt-4`}>
                    <div>
                      <NavLink to={"/registration"}
                        className={({ isActive }) =>
                          `inline-flex w-full justify-center items-center font-IRANYekanBold text-[20px] xl:text-[17px] ${isActive ? "text-mainColor border-b-2 border-mainColor" : "text-white"
                          }`
                        }>
                        {t('label5')}


                      </NavLink>
                    </div>


                  </Menu>

                </div>
                <a href="/signup" className="text-[25px] xl:text-[20px] font-IRANYekanExtra text-mainColor mt-5 mr-2 xl:mr-0 border-b-[2px] border-mainColor border-dashed">

                  {t('cta.demo')}
                </a>
              </div>

            </div>
          </div>
          : null
      }


    </>

  )
}

export default Navbar;