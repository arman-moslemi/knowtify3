import {Keyword} from "../../../assets/icon";
import {ButtonMain, MainModal} from "../.."
import {useState} from "react";
import {FaPen} from "react-icons/fa";
import {InputWithIcon} from "../../General";
const ProjectExcludeKeyword = () => {
    const [tags,
        setTags] = useState(["دیجی کالا", "هدست", "هندزفری"]);
    const [newTag,
        setNewTag] = useState(""); // مقدار جدید برای اضافه کردن

    const [addModalOpen,
        setAddModalOpen] = useState(false);
    const [editModalOpen,
        setEditModalOpen] = useState(false);
    const [selectedTagIndex,
        setSelectedTagIndex] = useState(null); // شاخص تگ انتخاب‌شده
    const [successAddModal,
        setsuccessAddModal] = useState(false);
    const [successEditModal,
        setsuccessEditModal] = useState(false);
        const [isHiding, setIsHiding] = useState(false); // کنترل انیمیشن خروج
        const [error, setError] = useState(false);
    const openAddModal = () => {

        setAddModalOpen(true);
    }

    const closeAddModal = () => {

        setAddModalOpen(false);
        setNewTag("");
    }

    const openEditModal = (index) => {
        setSelectedTagIndex(index); // شاخص تگ انتخاب‌شده
        setNewTag(tags[index]); // مقدار تگ را داخل اینپوت قرار بده
        setEditModalOpen(true);
    }

    const closeEditModal = () => {
        setNewTag("");
        setEditModalOpen(false);
    }

    const handleAddTag = () => {
        if (!newTag.trim()) {
            setError(true);
            return;
        }
    
        setTags((prevTags) => [...prevTags, newTag.trim()]); // اضافه کردن مقدار جدید
        setNewTag(""); // پاک کردن مقدار اینپوت
        setError(""); // پاک کردن پیام ارور
        closeAddModal(); // بستن مودال
        setsuccessAddModal(true);
    };
    
    const handleEditTag = () => {
        if (newTag.trim() && selectedTagIndex !== null) {
            setTags((prevTags) => prevTags.map((tag, index) => index === selectedTagIndex
                ? newTag.trim()
                : tag // جایگزینی تگ جدید
            ));
            closeEditModal();
            setsuccessEditModal(true);
        }
    };

    const closeSuccessModal = () => {
        setIsHiding(true); // شروع انیمیشن خروج
        setTimeout(() => {
            setsuccessAddModal(false); // پس از پایان انیمیشن، مودال را ببندید
            setIsHiding(false); // بازنشانی حالت
        }, 300); // مدت‌زمان انیمیشن (همان مقدار انیمیشن در CSS)
    };
    return ( <> <div className="bg-white rounded-xl mt-[20px]">
            <div
                className="flex items-center justify-between p-[20px] border-b border-dashed border-filterGray">

                <div className="flex items-center ">
                    <Keyword/>
                    <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                        این کلمات را شامل نشود

                    </span>

                </div>
                <div className="w-[85px] h-[40px]">
                    <ButtonMain btFunction={openAddModal}>
                        <p className="text-[16px]">
                            + افزودن
                        </p>
                    </ButtonMain>
                </div>
            </div>
            <p
                className="font-IRANYekanMedium text-sm leading-6 text-black p-[20px] text-justify">
                کلمات کلیدی تکمیلی - هیچ‌یک از این کلمات نباید وجود داشته باشند تا اطلاعات موردنظر جمع‌آوری شوند!

            </p>
            <div className="flex flex-wrap p-[20px]">
                {tags.map((tag, index) => (
                    <div
                        key={index}
                        className="flex ml-2 items-center justify-between py-1 px-2 mb-2 min-w-[100px] bg-lightYellow h-[30px] rounded-full">
                        <span className="text-mainColor font-IRANYekanMedium text-[12px]">{tag}</span>
                        <div
                            className="hover:cursor-pointer h-[20px] w-[20px] mr-2 rounded-full bg-mainColor flex items-center justify-center"
                            onClick={() => openEditModal(index)}>
                            <FaPen className="text-white" fontSize={10}/>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        {
        addModalOpen && (
            <MainModal
                w={"22%"}
                title={"این کلمات را شامل شود"}
                setShowModal={setAddModalOpen}
                buttonName={null}>
                <div className="text-center">
                    <InputWithIcon
                        value={newTag}
                        onChange={(e) => {
                            setNewTag(e.target.value);
                            if (error) {
                                setError(false); // پاک کردن ارور در هنگام تایپ
                            }
                        }}
                        marginBlock="10px"
                        placeholder="کلمه کلیدی را اینجا بنویسید"
                        error={ error ? "لطفا کلمه کلیدی خود را وارد کنید" : ""}
                        />

                    <div className="flex justify-center space-x-4 mt-6 items-center">
                        <button
                            onClick={handleAddTag}
                            className="bg-mainColor text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-yellowShadow">
                            افزودن
                        </button>
                        <button
                            className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                            onClick={closeAddModal}>
                            بستن
                        </button>
                    </div>
                </div>
            </MainModal>
        )
    }
    {
        editModalOpen && (
            <MainModal
                w={"22%"}
                title={"ویرایش کلمه کلیدی انتخاب شده"}
                setShowModal={setEditModalOpen}
                buttonName={null}>
                <div className="text-center">
                    <InputWithIcon
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        marginBlock="10px"
                        placeholder="کلمه کلیدی را اینجا بنویسید"/>

                    <div className="flex justify-center space-x-4 mt-6 items-center">
                        <button
                            onClick={handleEditTag}
                            className="bg-mainColor text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-yellowShadow">
                            ویرایش
                        </button>
                        <button
                            className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                            onClick={closeEditModal}>
                            بستن
                        </button>
                    </div>
                </div>
            </MainModal>
        )
    }

    {
        successAddModal && (
            <MainModal
                w={"10%"}
                title={""}
                setShowModal={setsuccessAddModal}
                buttonName={null}>
                <div className={`modal-success ${isHiding ? "hidden" : ""} text-center`}>
                    <p className="text-center text-black font-IRANYekanMedium my-4">
                        افزودن کلمه کلیدی با موفقیت انجام شد !
                    </p>

                    <div className="flex justify-center space-x-4">
                        <button
                            onClick={closeSuccessModal}
                            className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                            ادامه
                        </button>

                    </div>
                </div>
            </MainModal>
        )
    }

    {
        successEditModal && (
            <MainModal
                w={"10%"}
                title={""}
                setShowModal={setsuccessEditModal}
                buttonName={null}>
                <div className="text-center">
                    <p className="text-center text-black font-IRANYekanMedium my-4">
                        ویرایش کلمه کلیدی با موفقیت انجام شد !
                    </p>

                    <div className="flex justify-center space-x-4">
                        <button
                            onClick={() => setsuccessEditModal(false)}
                            className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                            ادامه
                        </button>

                    </div>
                </div>
            </MainModal>
        )
    } </>
    )
}

export default ProjectExcludeKeyword;