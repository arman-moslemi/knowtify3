import { createBrowserRouter } from "react-router-dom";
import { Main, RegistrationPage,Login } from "../components";
import Layout from "../layout/Layout";
import LoginLayout from "../layout/LoginLayout";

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
                element:<Login/>,
             
            },
          

    
        ],
    }
    
])