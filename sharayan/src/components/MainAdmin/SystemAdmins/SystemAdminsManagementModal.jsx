const SystemAdminsManagementModal = ({ data, setData }) => {
  const permissions = [
    { key: "userEditing_Ability", label: "امکان ویرایش اطلاعات کاربر" },
    { key: "userDeleting_Ability", label: "امکان حذف کاربر" },
    { key: "allocateAccount_Ability", label: "امکان تخصیص اشتراک به کاربر" },
    { key: "userBackup_Ability", label: "امکان پشتیبان گیری از اطلاعات کاربران" },
  ];

  const handleChange = (key, value) => {
    setData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="pt-[30px] pb-[70px]">
      {permissions.map(({ key, label }) => (
        <div
          key={key}
          className="w-full pb-[28px] pl-[28px] c550:pl-0 flex justify-between items-center"
        >
          <p className="font-IRANYekanBold text-[15px] xs:text-[13px] text-secondColor">
            {label}
          </p>
          <div className="flex items-center justify-center">
            <label className="flex items-center justify-center font-IRANYekanBold text-[15px] ml-[41px] c550:ml-[15px]">
              <input
                className="w-[15px] h-[15px] ml-[5px]"
                type="radio"
                name={key}
                value="true"
                checked={data[key] === true}
                onChange={() => handleChange(key, true)}
              />
              بله
            </label>
            <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
              <input
                className="w-[15px] h-[15px] ml-[5px]"
                type="radio"
                name={key}
                value="false"
                checked={data[key] === false}
                onChange={() => handleChange(key, false)}
              />
              خیر
            </label>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SystemAdminsManagementModal;