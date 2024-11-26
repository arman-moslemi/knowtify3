import { createBrowserRouter } from "react-router-dom";
import { Main, RegistrationPage, ServicePage, ContactUsPage, AboutUsPage } from "../components";
import Layout from "../layout/Layout";
import LoginLayout from "../layout/LoginLayout";
import LoginPage from "../pages/Login/LoginPage";
import ForgetPasswordPage from "../pages/Login/ForgetPasswordPage";
export const router =createBrowserRouter([
    {
        path: "/",
        element:<Layout/>,
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [
            {
                path:'/',
                element:<Main/>,
             
            },
            {
                path:'/registration',
                element:<RegistrationPage/>,
             
            },
            {
                path:'/service',
                element:<ServicePage/>,
             
            },
            {
                path:'/contactUs',
                element:<ContactUsPage/>,
             
            },
            {
                path:'/aboutUs',
                element:<AboutUsPage/>,
             
            }

            
        ],
    },
    {
        
        element:<LoginLayout/>,
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [
            {
                path:'/login',
                element:<LoginPage/>,
             
            },
            {
                path:'/forgetPassword',
                element:<ForgetPasswordPage/>,
             
            },
          

    
        ],
    }
    
])