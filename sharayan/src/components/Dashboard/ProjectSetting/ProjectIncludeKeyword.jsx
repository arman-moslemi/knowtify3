import { Keyword } from "../../../assets/icon";
import { ButtonMain, MainModal } from "../..";
import { useEffect, useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
import { InputWithIcon } from "../../General";
import { useTranslation } from "react-i18next";
const ProjectIncludeKeyword = ({ updateData, onUpdateIncludedKeywords, setUpdateData, handleUpdate }) => {
  const [tags, setTags] = useState([]);
  const { t, i18n } = useTranslation("projectSetting");
  const isFA = (i18n.language || "fa").startsWith("fa");
  const [newTag, setNewTag] = useState("");
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedTagIndex, setSelectedTagIndex] = useState(null);
  const [successAddModal, setSuccessAddModal] = useState(false);
  const [successEditModal, setSuccessEditModal] = useState(false);
  const [successDeleteModal, setSuccessDeleteModal] = useState(false);
  const [error, setError] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false); // Modal delete state
  // ✅ Initialize from alertData
  useEffect(() => {
    if (updateData.included_key_words) {
      setTags(updateData.included_key_words);
    }
  }, [updateData]);

  // ✅ Sync changes with parent
  useEffect(() => {
    if (onUpdateIncludedKeywords) {
      onUpdateIncludedKeywords(tags);
    }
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
    setTags((prev) => [...prev, newTag.trim()]);
    setNewTag("");
    setError(false);
    closeAddModal();
    setSuccessAddModal(true);
    setUpdateData({ ...updateData, included_key_words: [...tags, newTag.trim()] })

  };

  const handleEditTag = () => {
    if (newTag.trim() && selectedTagIndex !== null) {
      setTags((prev) =>
        prev.map((tag, idx) => (idx === selectedTagIndex ? newTag.trim() : tag))
      );
      const newTags = tags.map((tag, index) =>
        index === selectedTagIndex ? newTag.trim() : tag
      );
      setUpdateData((prev) => ({
        ...prev,
        included_key_words: newTags,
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
      setUpdateData({ ...updateData, included_key_words: newTags })


    }
  };

  return (
    <>
      <div className="bg-white rounded-xl mt-[20px]">
        <div className="flex items-center justify-between p-[20px] border-b border-dashed border-filterGray">
          <div className="flex items-center ">
            <Keyword />
            <span className={`font-IRANYekanExtra text-[15px] text-secondColor ${isFA ? "mr-2" : "ml-2"} `}>
              {t('project.keywordsInclude.title')}

            </span>
          </div>
          <div className="w-[85px] h-[40px]">
            <ButtonMain btFunction={openAddModal}>
              <p className="text-[16px]">+  {t('project.keywordsInclude.addButton')}</p>
            </ButtonMain>
          </div>
        </div>
        <p className="font-IRANYekanMedium text-sm leading-6 text-black p-[20px] text-justify">
          {t('project.keywordsInclude.help')}
        </p>
        <div className="flex flex-wrap p-[20px]">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="flex ml-2 items-center justify-between py-1 px-2 mb-2 min-w-[100px] bg-lightYellow h-[30px] rounded-full">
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
        <MainModal
          w={"22%"}
          title={t('project.keywordsInclude.modal.add.title')}
          setShowModal={setAddModalOpen}
          buttonName={null}>
          <div className="text-center">
            <InputWithIcon
              value={newTag}
              onChange={(e) => {
                setNewTag(e.target.value);
                if (error) setError(false);
              }}
              marginBlock="10px"
              placeholder={t('project.keywordsInclude.modal.add.placeholder')}
              error={error ? t('project.keywordsInclude.errors.required') : ""}
            />
            <div className="flex justify-center space-x-4 mt-6 items-center">
              <button
                onClick={handleAddTag}
                className="bg-mainColor text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-yellowShadow">
                {t('project.keywordsInclude.modal.add.confirm')}
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                onClick={closeAddModal}>
                {t('project.keywordsInclude.modal.add.cancel')}
              </button>
            </div>
          </div>
        </MainModal>
      )}

      {/* Edit Modal */}
      {editModalOpen && (
        <MainModal
          w={"22%"}
          title={t('project.keywordsInclude.modal.edit.title')}
          setShowModal={setEditModalOpen}
          buttonName={null}>
          <div className="text-center">
            <InputWithIcon
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              marginBlock="10px"
              placeholder={t('project.keywordsInclude.modal.edit.placeholder')}
            />
            <div className="flex justify-center space-x-4 mt-6 items-center">
              <button
                onClick={handleEditTag}
                className="bg-mainColor text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-yellowShadow">
                {t('project.keywordsInclude.modal.edit.confirm')}
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                onClick={closeEditModal}>
                {t('project.keywordsInclude.modal.edit.cancel')}
              </button>
            </div>
          </div>
        </MainModal>
      )}
      {/*Delete Modal*/}
      {deleteModalOpen && (
        <MainModal w={"22%"} title={""} setShowModal={setDeleteModalOpen}>
          <div className="text-center">
            <p className="text-black font-IRANYekanMedium my-4">{t('project.keywordsInclude.modal.delete.question')}</p>
            <div className="flex justify-center mt-6 items-center">
              <button
                onClick={handleDeleteTag}
                className="bg-buttonRed text-white px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px] shadow-redShadow"
              >
                {t('project.keywordsInclude.modal.delete.yes')}
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-1 rounded-md font-IRANYekanBold mx-2 h-[30px]"
                onClick={closeDeleteModal}
              >
                {t('project.keywordsInclude.modal.delete.no')}
              </button>
            </div>
          </div>
        </MainModal>
      )}
      {/* Success Modals */}
      {successAddModal && (
        <MainModal
          w={"22%"}
          title={""}
          setShowModal={setSuccessAddModal}
          buttonName={null}>
          <div className="text-center">
            <p className="text-center text-black font-IRANYekanMedium my-4">
              {t('project.keywordsInclude.modal.add.success')}
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => { handleUpdate(); setSuccessAddModal(false); }}
                className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                {t('project.keywordsInclude.modal.continue')}
              </button>
            </div>
          </div>
        </MainModal>
      )}

      {successEditModal && (
        <MainModal
          w={"22%"}
          title={""}
          setShowModal={setSuccessEditModal}
          buttonName={null}>
          <div className="text-center">
            <p className="text-center text-black font-IRANYekanMedium my-4">
              {t('project.keywordsInclude.modal.edit.success')}
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => {
                  handleUpdate();
                  setSuccessEditModal(false);
                }}
                className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2">
                {t('project.keywordsInclude.modal.continue')}
              </button>
            </div>
          </div>
        </MainModal>
      )}
      {successDeleteModal && (
        <MainModal w={"22%"} title={""} setShowModal={setSuccessDeleteModal}>
          <div className="text-center">
            <p className="text-center text-black font-IRANYekanMedium my-4">
              {t('project.keywordsInclude.modal.delete.success')}
            </p>

            <div className="flex justify-center space-x-4">
              <button
                onClick={() => {
                  handleUpdate();
                  setSuccessDeleteModal(false);
                }}
                className="bg-green text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
              >
                {t('project.keywordsInclude.modal.continue')}
              </button>
            </div>
          </div>
        </MainModal>
      )}
    </>
  );
};

export default ProjectIncludeKeyword;
