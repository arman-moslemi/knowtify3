import { ProjectIcon } from "../../../assets/icon";
import {ButtonMain,MainModal} from "../../../components";
import { FaEye,FaTrash, FaCog } from "react-icons/fa";
import {useState} from "react"
import { useNavigate } from "react-router-dom";
const ProjectsList = ({props}) =>{
    let navigate=useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false); // مدیریت نمایش مودال
    const [selectedRowIndex, setSelectedRowIndex] = useState(null); // ذخیره ایندکس ردیف انتخاب شده
 
    const [tableData,setTableData] = useState ([
        { listNumber: "1",
        projectName: "مسعود پزشکیان",
        keyWord: "پزشکیان،رئیس جمهور،ایران",
        action: null
        },
        { listNumber: "2",
        projectName: "سعید جلیلی",
        keyWord: "انتخابات ، ایران ، جلیلی",
        action:null
        },
        
    ]);
    tableData.forEach((row, index) => {
        row.action = (
            <div className="flex items-center justify-center">
                <div
                    className="w-[40px] h-[40px] rounded-full flex items-center justify-center align-middle bg-eyeBg mx-1 hover:cursor-pointer" onClick={()=>navigate("../mentions")}
                >
                    <FaEye fill="#27debf" fontSize={20} />
                </div>
                <div
                    className="w-[40px] h-[40px] rounded-full flex items-center justify-center align-middle bg-cogBg mx-1 hover:cursor-pointer" onClick={()=>navigate("../projectSetting")}
                >
                    <FaCog fill="#ffc727" fontSize={20} />
                </div>
                <div
                    onClick={() => handleDeleteClick(index)}// فراخوانی تابع هنگام کلیک
                    className="w-[40px] h-[40px] rounded-full flex items-center justify-center align-middle bg-trashBg mx-1 hover:cursor-pointer"
                >
                    <FaTrash fill="#ff0012" fontSize={20} />
                </div>
            </div>
        );
    });
      // تابع باز کردن مودال
      const handleDeleteClick = (index) => {
        setSelectedRowIndex(index); // ذخیره ایندکس ردیف انتخاب‌شده
        setIsModalOpen(true); // باز کردن مودال
    };

    const deleteRow = () => {
        if (selectedRowIndex !== null) {
            setTableData((prevData) =>
                prevData
                    .filter((_, index) => index !== selectedRowIndex) // حذف ردیف
                    .map((row, index) => ({ ...row, listNumber: (index + 1).toString() })) // بازتنظیم شماره‌ها
            );
        }
        closeModal(); // بستن مودال
    };

    // تابع بستن مودال
    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedRowIndex(null); // ریست اطلاعات ردیف انتخاب شده
    };
    return(
        <div className="flex w-full flex-col items-center justify-start">
        <div className="flex  w-full items-center justify-between p-[20px] border-b border-b-filterGray border-dashed">
            <div className="flex items-center">
                <ProjectIcon width="25px" height="25px" fill="#2e3f59" />
                <span className="pageTitle">پروژه‌ها</span>
            </div>
            <div className="w-[145px] h-[35px]">
                <ButtonMain btFunction={()=>navigate("/setUpProject")} >
                   <p className="text-[16px]">
                   + تعریف پروژه
                   </p>
                </ButtonMain>
            </div>
            
        </div>
        <div className=" w-[96%] my-[20px] overflow-auto rounded-lg border border-[#f1f1f3]" >
            <table className="w-full min-w-[600px]">
                
                
                    <tr className="w-full">
                        <th className="border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">ردیف</th>
                        <th className="border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">عنوان پروژه</th>
                        <th className="border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-right text-base font-IRANYekanExtra text-secondColor">کلمات کلیدی</th>
                        <th className="border-b border-dashed border-[#f1f1f3] px-4 py-[20px] text-center text-base font-IRANYekanExtra text-secondColor">عملیات</th>
                    </tr>
                
                {/* بدنه جدول */}
                
                    {tableData.map((row, index) => (
                        <tr
                            key={index}
                            className={`${
                                index % 2 === 0 ? "bg-white" : "bg-gray-50"
                            } last:border-b-0 border-b w-full border-dashed border-[#f1f1f3]`}
                        >
                            <td className=" px-4 py-[20px]  text-right text-sm font-IRANYekanMedium">
                                {row.listNumber}
                            </td>
                            <td className=" px-4 py-[20px]  text-right text-sm font-IRANYekanMedium">
                                {row.projectName}
                            </td>
                            <td className=" px-4 py-[20px]  text-right text-sm font-IRANYekanMedium">
                                {row.keyWord}
                            </td>
                            <td className=" px-4 py-[20px]  text-center text-sm font-IRANYekanMedium">
                                {row.action}
                            </td>
                        </tr>
                    ))}
                
            </table>
            
        </div>


            {/* مودال حذف */}
            {isModalOpen && (
                <MainModal w={"22%"}
                title={"تأیید حذف"}
                setShowModal={setIsModalOpen}
                buttonName={null}>
                    <div className="text-center">
                        <p className="text-center text-black font-IRANYekanMedium my-4">
                            آیا مطمئن هستید که می‌خواهید این ردیف را حذف کنید؟
                        </p>
                       
                        <div className="flex justify-center space-x-4">
                            <button
                                className="bg-redBg text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                                onClick={deleteRow}
                            >
                                حذف
                            </button>
                            <button
                                className="bg-gray-300 text-black px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                                onClick={closeModal}
                            >
                                لغو
                            </button>
                        </div>
                    </div>
                </MainModal>
            )}
        </div>
    )
}

export default ProjectsList;