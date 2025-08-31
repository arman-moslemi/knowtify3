import { Keyword } from "../../../assets/icon";
import { ButtonMain, MainModal } from "../..";
import { useState, useEffect } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
import { InputWithIcon } from "../../General";

const ProjectExcludeKeyword = ({ updateData, setAlertData, setUpdateData }) => {
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState("");

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedTagIndex, setSelectedTagIndex] = useState(null);
  const [successAddModal, setSuccessAddModal] = useState(false);
  const [successEditModal, setSuccessEditModal] = useState(false);
  const [isHiding, setIsHiding] = useState(false);
  const [error, setError] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false); // Modal delete state

  // ⬇ Initialize from alertData
  useEffect(() => {
    if (updateData.excluded_key_words) {
      setTags(updateData.excluded_key_words);
    }
  }, [updateData]);

  const syncToParent = (newTags) => {
    setTags(newTags);
    setUpdateData((prev) => ({
      ...prev,
      excluded_key_words: newTags,
    }));
  };

  const openAddModal = () => setAddModalOpen(true);
  const closeAddModal = () => {
    setAddModalOpen(false);
    setNewTag("");
  };

  const openEditModal = (index) => {
    setSelectedTagIndex(index);
    setNewTag(tags[index]);
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setNewTag("");
    setEditModalOpen(false);
  };
  const openDeleteModal = (index) => {
    setSelectedTagIndex(index);
    setDeleteModalOpen(true);
  };
  const closeDeleteModal = () => {
    setDeleteModalOpen(false);
    setSelectedTagIndex(null);
  };
  const handleAddTag = () => {
    if (!newTag.trim()) {
      setError(true);
      return;
    }
    const newTags = [...tags, newTag.trim()];
    // syncToParent(newTags);
    setNewTag("");
    setError(false);
    closeAddModal();
    setSuccessAddModal(true);
    setUpdateData({ ...updateData, excluded_key_words: [...tags, newTag.trim()] })

  };

  const handleEditTag = () => {
    if (newTag.trim() && selectedTagIndex !== null) {
      const newTags = tags.map((tag, index) =>
        index === selectedTagIndex ? newTag.trim() : tag
      );
      syncToParent(newTags);
      closeEditModal();
      setSuccessEditModal(true);
    }
  };

  const closeSuccessModal = () => {
    setIsHiding(true);
    setTimeout(() => {
      setSuccessAddModal(false);
      setIsHiding(false);
    }, 300);
  };
  const handleDeleteTag = () => {
    if (selectedTagIndex !== null) {
      setTags((prevTags) =>
        prevTags.filter((tag, index) => index !== selectedTagIndex)
      );
      const newTags = tags.filter((tag, index) => index !== selectedTagIndex)
      setUpdateData({ ...updateData, excluded_key_words: newTags })
      closeDeleteModal();
    }
  };
  return (
    <>
      <div className="bg-white rounded-xl mt-[20px]">
        <div className="flex items-center justify-between p-[20px] border-b border-dashed border-filterGray">
          <div className="flex items-center">
            <Keyword />
            <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
              این کلمات را شامل نشود
            </span>
          </div>
          <div className="w-[85px] h-[40px]">
            <ButtonMain btFunction={openAddModal}>
              <p className="text-[16px]">+ افزودن</p>
            </ButtonMain>
          </div>
        </div>
        <p className="font-IRANYekanMedium text-sm leading-6 text-black p-[20px] text-justify">
          کلمات کلیدی تکمیلی - هیچ‌یک از این کلمات نباید وجود داشته باشند تا اطلاعات موردنظر جمع‌آوری شوند!
        </p>
        <div className="flex flex-wrap p-[20px]">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="flex ml-2 items-center justify-between py-1 px-2 mb-2 min-w-[100px] bg-lightYellow h-[30px] rounded-full"
            >
              <span className="text-mainColor font-IRANYekanMedium text-[12px]">{tag}</span>
              <div className="flex items-center">
                <div
                  className="hover:cursor-pointer h-[20px] w-[20px] mr-2 rounded-full bg-mainColor flex items-center justify-center"
                  onClick={() => openEditModal(index)}
                >
                  <FaPen className="text-white" fontSize={10} />
                </div>
                <div
                  className="hover:cursor-pointer h-[20px] w-[20px] mr-1 rounded-full bg-buttonRed flex items-center justify-center"
                  onClick={() => openDeleteModal(index)} // Open delete modal on click
                >
                  <FaTrash className="text-white" fontSize={10} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Modal */}
      {addModalOpen && (
        <MainModal w={"22%"} title={"این کلمات را شامل نشود"} setShowModal={setAddModalOpen}>
          <div className="text-center">
            <InputWithIcon
              value={newTag}
              onChange={(e) => {
                setNewTag(e.target.value);
                if (error) setError(false);
              }}
              marginBlock="10px"
              placeholder="کلمه کلیدی را اینجا بنویسید"
              error={error ? "لطفا کلمه کلیدی خود را وارد کنید" : ""}
            />

            <div className="flex justify-center space-x-4 mt-6 items-center">
              <button
                onClick={handleAddTag}
                className="bg-mainColor text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-yellowShadow"
              >
                افزودن
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                onClick={closeAddModal}
              >
                بستن
              </button>
            </div>
          </div>
        </MainModal>
      )}

      {/* Edit Modal */}
      {editModalOpen && (
        <MainModal
          w={"22%"}
          title={"ویرایش کلمه کلیدی انتخاب شده"}
          setShowModal={setEditModalOpen}
        >
          <div className="text-center">
            <InputWithIcon
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              marginBlock="10px"
              placeholder="کلمه کلیدی را اینجا بنویسید"
            />

            <div className="flex justify-center space-x-4 mt-6 items-center">
              <button
                onClick={handleEditTag}
                className="bg-mainColor text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-yellowShadow"
              >
                ویرایش
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                onClick={closeEditModal}
              >
                بستن
              </button>
            </div>
          </div>
        </MainModal>
      )}
      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <MainModal w={"22%"} title={""} setShowModal={setDeleteModalOpen}>
          <div className="text-center">
            <p className="text-black font-IRANYekanMedium my-4">آیا از حذف این کلمه کلیدی اطمینان دارید؟</p>
            <div className="flex justify-center mt-6 items-center">
              <button
                onClick={handleDeleteTag}
                className="bg-buttonRed text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-redShadow"
              >
                بله
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                onClick={closeDeleteModal}
              >
                خیر
              </button>
            </div>
          </div>
        </MainModal>
      )}
      {/* Success Add Modal */}
      {successAddModal && (
        <MainModal w={"22%"} title={""} setShowModal={setSuccessAddModal}>
          <div className={`modal-success ${isHiding ? "hidden" : ""} text-center`}>
            <p className="text-center text-black font-IRANYekanMedium my-4">
              افزودن کلمه کلیدی با موفقیت انجام شد !
            </p>

            <div className="flex justify-center space-x-4">
              <button
                onClick={closeSuccessModal}
                className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
              >
                ادامه
              </button>
            </div>
          </div>
        </MainModal>
      )}

      {/* Success Edit Modal */}
      {successEditModal && (
        <MainModal w={"22%"} title={""} setShowModal={setSuccessEditModal}>
          <div className="text-center">
            <p className="text-center text-black font-IRANYekanMedium my-4">
              ویرایش کلمه کلیدی با موفقیت انجام شد !
            </p>

            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setSuccessEditModal(false)}
                className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
              >
                ادامه
              </button>
            </div>
          </div>
        </MainModal>
      )}
    </>
  );
};

export default ProjectExcludeKeyword;
