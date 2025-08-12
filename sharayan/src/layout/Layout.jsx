import {Outlet} from "react-router-dom"
import { Navbar,Footer } from "../components";
import ScrollToTop from "../components/General/ScrollToTop";
const Layout = () =>{

    return(
        <>
        <ScrollToTop/>
        <Navbar/>
        <Outlet/>
        <Footer/>
      
        </>
    )
}

export default Layout;