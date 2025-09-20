import {MainTop, MainCenter, MainBottom} from "../../../components"
import ScrollToTop from "../../General/ScrollToTop";

const MainLayout = () => {
    return(
        <div>
            <ScrollToTop/>
            <MainTop/>
            <MainCenter/>
            <MainBottom/>            
        </div>
    )
}

export default MainLayout;
