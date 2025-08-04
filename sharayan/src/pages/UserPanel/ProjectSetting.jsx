
import { ProjectName,ProjectKeyword,ProjectIncludeKeyword,ProjectExcludeKeyword,ProjectSelectSource } from "../../components/Dashboard";
const ProjectSetting = () =>{

    return(
        <>
        <div className="w-[60%] xl:w-[98%] mx-auto">
            <ProjectName/>
            <ProjectKeyword/>
            <ProjectIncludeKeyword/>
            <ProjectExcludeKeyword/>
            <ProjectSelectSource/>
        </div>
        </>
    )
}

export default ProjectSetting;