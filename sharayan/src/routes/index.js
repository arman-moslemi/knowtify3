import { createBrowserRouter } from "react-router-dom";
import { Main, RegistrationPage, ServicePage, ContactUsPage, AboutUsPage, WeblogPage, ArticlePage } from "../components";
import {
    SystemAdminsPage, SystemUsersPage, AdminReportPage, SubscriptionPage, EditSubscriptionPage,
    EditSpecialSubscriptionPage, DetailSubscriptionPage, DetailSubscriptionSpecialPage,
    SpecialSubscriptionRequestInfoPage, AdminAboutUsPage, AdminContactUsPage, LoginAdminPage
} from "../components";
import Layout from "../layout/Layout";
import MainAdminLayout from "../layout/MainAdminLayout";
import LoginLayout from "../layout/LoginLayout";
import LoginPage from "../pages/Login/LoginPage";
import ForgetPasswordPage from "../pages/Login/ForgetPasswordPage";
import Verify from "../pages/Login/Verify";
import SetPassword from "../pages/Login/SetPassword";
import SignUp from "../pages/Login/SignUp";
import SetupProject from "../pages/UserPanel/SetupProject";
import VerifyEmail from "../pages/Login/VerifyEmail";
import DashboardLayout from "../layout/DashboardLayout";
import Projects from "../pages/UserPanel/Projects";
import Mentions from "../pages/UserPanel/Mentions";
import ProjectSetting from "../pages/UserPanel/ProjectSetting";
import PdfReport from "../pages/UserPanel/PdfReport";
import UserSetting from "../pages/UserPanel/UserSetting";
import Analysis from "../pages/UserPanel/Analysis";
import Compare from "../pages/UserPanel/Compare";

import Comments from "../pages/UserPanel/Comments";
/********chatbot******** */
import ChatbotMentions from "../pages/Chatbot/ChatbotMentions";
import ChatbotCompare from "../pages/Chatbot/ChatbotCompare";
/********blog******** */
import MainAdminNewsCategory from "../pages/MainAdminPage/MainAdminNewsCategory";
import MainAdminNewsCategoryAdd from "../pages/MainAdminPage/MainAdminNewsCategoryAdd";
import MainAdminNewsCategoryEdit from "../pages/MainAdminPage/MainAdminNewsCategoryEdit";
import MainAdminEditNewsRelease from "../pages/MainAdminPage/MainAdminEditNewsRelease";
import MainAdminEditNews from "../pages/MainAdminPage/MainAdminEditNews";
import MainAdminPublishedNewses from "../pages/MainAdminPage/MainAdminPublishedNewses";
import MainAdminRejectedNewses from "../pages/MainAdminPage/MainAdminRejectedNewses";
import MainAdminScheduledArticles from "../pages/MainAdminPage/MainAdminScheduledArticles";
import MainAdminNewsPendingConfirmation from "../pages/MainAdminPage/MainAdminNewsPendingConfirmation";
import MainAdminTagsCategory from "../pages/MainAdminPage/MainAdminTagsCategory";
import MainAdminTagsCategoryAdd from "../pages/MainAdminPage/MainAdminTagsCategoryAdd";
import MainAdminTagsCategoryEdit from "../pages/MainAdminPage/MainAdminTagsCategoryEdit";
import MainAdminUploadNews from "../pages/MainAdminPage/MainAdminUploadNews";
import MainAdminUploadNewsRelease from "../pages/MainAdminPage/MainAdminUploadNewsRelease";
import MainAdminUploadNewsConfirmation from "../pages/MainAdminPage/MainAdminUploadNewsConfirmation";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [
            {
                path: '/',
                element: <Main />,

            },
            {
                path: '/registration',
                element: <RegistrationPage />,

            },
            {
                path: '/service',
                element: <ServicePage />,

            },
            {
                path: '/contactUs',
                element: <ContactUsPage />,

            },
            {
                path: '/aboutUs',
                element: <AboutUsPage />,

            },
            {
                path: '/weblog',
                element: <WeblogPage />,

            },
            {
                path: '/article/:id',
                element: <ArticlePage />,

            }


        ],
    },
    {

        element: <LoginLayout />,
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),
        children: [
            {
                path: '/login',
                element: <LoginPage />,

            },
            {
                path: '/loginAdmin',
                element: <LoginAdminPage />,

            },
            {
                path: '/forgetPassword',
                element: <ForgetPasswordPage />,

            },
            {
                path: '/verify',
                element: <Verify />,

            },
            {
                path: '/verifyEmail',
                element: <VerifyEmail />,

            },
            {
                path: '/setPassword',
                element: <SetPassword />,

            },
            {
                path: '/signup',
                element: <SignUp />,

            },




        ],
    },
    {
        path: '/setUpProject',
        element: <SetupProject />,
        errorElement: (
            <h3 className="text-center">Nothing !</h3>
        ),

    },
    {
        element: <DashboardLayout />,
        path: '/dashboard',
        errorElement: <h3 className="text-center">Nothing !</h3>,
        children: [

            { path: 'projects', element: <Projects /> },
            { path: 'mentions', element: <Mentions /> },
            { path: 'projectSetting', element: <ProjectSetting /> },
            { path: 'pdfReport', element: <PdfReport /> },
            { path: 'userSetting', element: <UserSetting /> },
            { path: 'analysis', element: <Analysis /> },
            { path: 'compare', element: <Compare /> },

            { path: 'comments/:id', element: <Comments /> },
            { path: 'chatbotMentions', element: <ChatbotMentions /> },
            { path: 'chatbotMentions/:sessionId', element: <ChatbotMentions /> },
            { path: 'chatbotCompare', element: <ChatbotCompare /> },

        ]
    },
    {
        element: <MainAdminLayout />,
        path: '/mainAdmin',
        errorElement: <h3 className="text-center">Nothing !</h3>,
        children: [

            { path: 'systemUsers', element: <SystemUsersPage /> },
            { path: 'systemAdmins', element: <SystemAdminsPage /> },
            { path: 'adminReport', element: <AdminReportPage /> },
            { path: 'subscriptions', element: <SubscriptionPage /> },
            { path: 'editSubscription', element: <EditSubscriptionPage /> },
            { path: 'editSpecialSubscription', element: <EditSpecialSubscriptionPage /> },
            { path: 'detailSubscription', element: <DetailSubscriptionPage /> },
            { path: 'detailSubscriptionSpecial', element: <DetailSubscriptionSpecialPage /> },
            { path: 'specialSubscriptionRequestInfo', element: <SpecialSubscriptionRequestInfoPage /> },
            { path: 'aboutUs', element: <AdminAboutUsPage /> },
            { path: 'contactUs', element: <AdminContactUsPage /> },
            //blog
            {
                path: 'PublishedNewses',
                element: <MainAdminPublishedNewses />
            },
            {
                path: 'ScheduledNews',
                element: <MainAdminScheduledArticles />
            },
            {
                path: 'rejectedNewses',
                element: <MainAdminRejectedNewses />
            },
            {
                path: 'newsPendingConfirmation',
                element: <MainAdminNewsPendingConfirmation />
            },

            {
                path: 'newsCategory',
                element: <MainAdminNewsCategory />,
                children: [
                    {
                        path: 'newsCategory/add',
                        element: <MainAdminNewsCategoryAdd />
                    }, {
                        path: 'newsCategory/edit',
                        element: <MainAdminNewsCategoryEdit />
                    }
                ]
            },
            {
                path: 'tagsCategory',
                element: <MainAdminTagsCategory />,
                children: [
                    {
                        path: 'tagsCategory/add',
                        element: <MainAdminTagsCategoryAdd />
                    }, {
                        path: 'tagsCategory/edit',
                        element: <MainAdminTagsCategoryEdit />
                    }
                ]
            }, {
                path: 'uploadNews',
                element: <MainAdminUploadNews />,
                children: [
                    {
                        path: 'release',
                        element: <MainAdminUploadNewsRelease />
                    }, {
                        path: 'confirmation',
                        element: <MainAdminUploadNewsConfirmation />
                    }
                ]
            }, {
                path: 'editNews',
                element: <MainAdminEditNews />,
                children: [
                    {
                        path: 'editNews/release',
                        element: <MainAdminEditNewsRelease />
                    }
                ]
            },

            {
                path: '/mainAdmin/newsCategory',
                element: <MainAdminNewsCategory />,
                children: [
                    {
                        path: '/mainAdmin/newsCategory/add',
                        element: <MainAdminNewsCategoryAdd />
                    }, {
                        path: '/mainAdmin/newsCategory/edit',
                        element: <MainAdminNewsCategoryEdit />
                    }
                ]
            },





        ]
    }


])