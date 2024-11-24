import { createBrowserRouter } from "react-router-dom";
import { Main, RegistrationPage } from "../components";
import Layout from "../layout/Layout";
// import LayoutMainAdmin from "../layout/LayoutMainAdmin";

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

            // ,{
            //     path:'/single',
            //     element:<SingleNews/>,
             
            // }
            // ,{
            //     path:'/contact-us',
            //     element:<ContactUs/>,
             
            // }
            // ,{
            //     path:'/about-us',
            //     element:<AboutUs/>,
             
            // }
        ],
    },
    // {
    //     path: "/mainAdmin",
    //     element:<LayoutMainAdmin/>,
    //     errorElement: (
    //         <h3 className="text-center">Nothing !</h3>
    //     ),
    //     children: [
    //         {
    //             path:'/mainAdmin/writers',
    //             element:<MainAdminWriters/>,
             
    //         }
    //         ,{
    //             path:'/mainAdmin/PublishedNewses',
    //             element:<MainAdminPublishedNewses/>,
             
    //         }
    //         ,{
    //             path:'/mainAdmin/newsPendingConfirmation',
    //             element:<MainAdminNewsPendingConfirmation/>,
    //         }
    //         ,{
    //             path:'/mainAdmin/newsCategory',
    //             element:<MainAdminNewsCategory/>,
    //             children: [
    //                 {
    //                     path:'/mainAdmin/newsCategory/add',
    //                     element:<MainAdminNewsCategoryAdd/>,
                     
    //                 }
    //                 ,{
    //                     path:'/mainAdmin/newsCategory/edit',
    //                     element:<MainAdminNewsCategoryEdit/>,
                     
    //                 }
    //             ],
             
    //         }
    //         ,{
    //             path:'/mainAdmin/uploadNews',
    //             element:<MainAdminUploadNews/>,
    //             children: [
    //                 {
    //                     path:'/mainAdmin/uploadNews/release',
    //                     element:<MainAdminUploadNewsRelease/>,
                     
    //                 }
    //                 ,{
    //                     path:'/mainAdmin/uploadNews/confirmation',
    //                     element:<MainAdminUploadNewsConfirmation/>,
                     
    //                 }
    //             ],
             
    //         }
    //         ,{
    //             path:'/mainAdmin/definitionAdvertising',
    //             element:<MainAdminDefinitionAdvertising/>,
    //         }
    //         ,{
    //             path:'/mainAdmin/socialNetworks',
    //             element:<MainAdminSocialNetworks/>,
    //         }
    //         ,{
    //             path:'/mainAdmin/aboutUs',
    //             element:<MainAdminAboutUs/>,
    //         }
            
            
           
    //     ],
    // },
    // {
    //     path: "/login",
    //     element:<Login/>,
    //     errorElement: (
    //         <h3 className="text-center">Nothing !</h3>
    //     ),
    // },
])