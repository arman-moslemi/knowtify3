import React from "react";
import PropTypes from "prop-types";

const InputWithIcon = ({
  icon,
  placeholder,
  onChange,
  value,
  type = "text",
  width = "100%",
  marginTop = "0px",
}) => {
  return (
    <div
      className="border border-inputBorder flex align-middle rounded-md items-center py-[5px] px-[10px] bg-white h-[40px]"
      style={{ width, marginTop }} // تنظیم عرض و مارجین بالا بر اساس پراپس
    >
      {icon && <span className="ml-2">{icon}</span>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="border-none outline-none font-IRANYekanNormal text-[12px] w-full"
      />
    </div>
  );
};

InputWithIcon.propTypes = {
  icon: PropTypes.node,
  placeholder: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  type: PropTypes.string,
  width: PropTypes.string, // تعریف پراپ عرض
  marginTop: PropTypes.string, // تعریف پراپ مارجین بالا
};

export default InputWithIcon;
