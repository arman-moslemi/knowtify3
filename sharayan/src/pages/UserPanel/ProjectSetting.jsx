
import { ProjectName,ProjectKeyword,ProjectIncludeKeyword } from "../../components/Dashboard";
const ProjectSetting = () =>{

    return(
        <>
        <div className="w-[60%] mx-auto">
            <ProjectName/>
            <ProjectKeyword/>
            <ProjectIncludeKeyword/>
        </div>
        </>
    )
}

export default ProjectSetting;