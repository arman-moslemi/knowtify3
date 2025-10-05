import { Keyword } from "../../../assets/icon";
import { ButtonMain, MainModal } from "../../../components";
import { useState, useEffect } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
import { InputWithIcon } from "../../General";
import { useTranslation } from "react-i18next";
const ProjectKeyword = ({ updateData, onUpdate, setUpdateData, handleUpdate }) => {
  const { t, i18n } = useTranslation("projectSetting");
  const isFA = (i18n.language || "fa").startsWith("fa");
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState("");

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false); // Modal delete state
  const [selectedTagIndex, setSelectedTagIndex] = useState(null);

  const [successAddModal, setSuccessAddModal] = useState(false);
  const [successEditModal, setSuccessEditModal] = useState(false);
  const [successDeleteModal, setSuccessDeleteModal] = useState(false);
  const [error, setError] = useState(false);

  // Load initial tags from alertData only once
  useEffect(() => {
    if (Array.isArray(updateData.required_key_words)) {
      setTags(updateData.required_key_words);
    }
  }, [updateData]);

  // Notify parent on tags update
  useEffect(() => {
    if (onUpdate) setUpdateData(tags);
  }, [tags]);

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
    setTags((prevTags) => [...prevTags, newTag.trim()]);
    setNewTag("");
    setError(false);
    closeAddModal();
    setSuccessAddModal(true);

    setUpdateData({ ...updateData, required_key_words: [...tags, newTag.trim()] })
  };

  const handleEditTag = () => {
    if (newTag.trim() && selectedTagIndex !== null) {
      setTags((prevTags) =>
        prevTags.map((tag, index) =>
          index === selectedTagIndex ? newTag.trim() : tag
        )
      );
      const newTags = tags.map((tag, index) =>
        index === selectedTagIndex ? newTag.trim() : tag
      );
      setUpdateData((prev) => ({
        ...prev,
        required_key_words: newTags,
      }));
      closeEditModal();
      setSuccessEditModal(true);
    }
  };

  const handleDeleteTag = () => {
    if (selectedTagIndex !== null) {
      setTags((prevTags) =>
        prevTags.filter((tag, index) => index !== selectedTagIndex)
      );
      const newTags = tags.filter((tag, index) => index !== selectedTagIndex)
      closeDeleteModal();
      setSuccessDeleteModal(true);
      setUpdateData({ ...updateData, required_key_words: newTags })

    }
  };

  return (
    <>
      <div className="bg-white rounded-xl mt-[20px]">
        <div className="flex items-center justify-between p-[20px] border-b border-dashed border-filterGray">
          <div className="flex items-center">
            <Keyword />
            <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"} `}>
              {t('project.keywordsMain.title')}
            </span>
          </div>
          <div className="w-[85px] h-[40px]">
            <ButtonMain btFunction={openAddModal}>
              <p className="text-[16px]">

                +  {t('project.keywordsExclude.addButton')}
              </p>
            </ButtonMain>
          </div>
        </div>
        <p className="font-IRANYekanMedium text-sm leading-6 text-black p-[20px] text-justify">
          {t('project.keywordsMain.help')}
        </p>
        <div className="flex flex-wrap p-[20px]">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="flex ml-2 items-center justify-center py-1 px-2 mb-2 min-w-[60px] bg-lightYellow h-[30px] rounded-full"
            >
              <span className="text-mainColor font-IRANYekanMedium text-[15px]">{tag}</span>
              {/* <div className="flex items-center">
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
              </div> */}
            </div>
          ))}
        </div>
      </div>

      {/* Add Modal */}
      {addModalOpen && (
        <MainModal w={"22%"} title={t('project.keywordsMain.modal.add.title')} setShowModal={setAddModalOpen}>
          <div className="text-center">
            <InputWithIcon
              value={newTag}
              onChange={(e) => {
                setNewTag(e.target.value);
                if (error) setError(false);
              }}
              marginBlock="10px"
              placeholder={t('project.keywordsMain.modal.add.placeholder')}
              error={error ? t('project.keywordsMain.errors.required') : ""}
            />
            <div className="flex justify-center mt-6 items-center">
              <button
                onClick={handleAddTag}
                className="bg-mainColor text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-yellowShadow"
              >
                {t('project.keywordsMain.modal.add.confirm')}
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                onClick={closeAddModal}
              >
                {t('project.keywordsMain.modal.add.cancel')}
              </button>
            </div>
          </div>
        </MainModal>
      )}

      {/* Edit Modal */}
      {editModalOpen && (
        <MainModal w={"22%"} title={t('project.keywordsMain.modal.edit.title')} setShowModal={setEditModalOpen}>
          <div className="text-center">
            <InputWithIcon
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              marginBlock="10px"
              placeholder={t('project.keywordsMain.modal.edit.placeholder')}
            />
            <div className="flex justify-center mt-6 items-center">
              <button
                onClick={handleEditTag}
                className="bg-mainColor text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-yellowShadow"
              >
                {t('project.keywordsMain.modal.edit.confirm')}
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                onClick={closeEditModal}
              >
                {t('project.keywordsMain.modal.edit.cancel')}
              </button>
            </div>
          </div>
        </MainModal>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <MainModal w={"22%"} title={t('project.keywordsMain.modal.delete.question')} setShowModal={setDeleteModalOpen}>
          <div className="text-center">
            <p className="text-black font-IRANYekanMedium my-4">{t('project.keywordsMain.modal.delete.title')}  </p>
            <div className="flex justify-center mt-6 items-center">
              <button
                onClick={handleDeleteTag}
                className="bg-buttonRed text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-redShadow"
              >
                {t('project.keywordsMain.modal.delete.yes')}
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                onClick={closeDeleteModal}
              >
                {t('project.keywordsMain.modal.delete.no')}
              </button>
            </div>
          </div>
        </MainModal>
      )}

      {/* Success Modals */}
      {successAddModal && (
        <MainModal w={"22%"} title={""} setShowModal={setSuccessAddModal}>
          <div className="text-center">
            <p className="text-black font-IRANYekanMedium my-4">{t('project.keywordsMain.modal.add.success')}</p>
            <button
              onClick={() => { handleUpdate(); setSuccessAddModal(false); }}
              className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
            >
              {t('project.keywordsMain.modal.continue')}
            </button>
          </div>
        </MainModal>
      )}

      {successEditModal && (
        <MainModal w={"22%"} title={""} setShowModal={setSuccessEditModal}>
          <div className="text-center">
            <p className="text-black font-IRANYekanMedium my-4">{t('project.keywordsMain.modal.edit.success')}</p>
            <button
              onClick={() => {
                handleUpdate();
                setSuccessEditModal(false);
              }}
              className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
            >
              {t('project.keywordsMain.modal.continue')}
            </button>
          </div>
        </MainModal>
      )}
      {successDeleteModal && (
        <MainModal w={"22%"} title={""} setShowModal={setSuccessDeleteModal}>
          <div className="text-center">
            <p className="text-center text-black font-IRANYekanMedium my-4">
              {t('project.keywordsMain.modal.delete.success')}
            </p>

            <div className="flex justify-center space-x-4">
              <button
                onClick={() => {
                  handleUpdate();
                  setSuccessDeleteModal(false);
                }}
                className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
              >
                {t('project.keywordsMain.modal.continue')}
              </button>
            </div>
          </div>
        </MainModal>
      )}
    </>
  );
};

export default ProjectKeyword;
