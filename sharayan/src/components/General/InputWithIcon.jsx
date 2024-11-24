import React from "react";
import PropTypes from "prop-types";

const InputWithIcon = ({
  label,
  icon,
  placeholder,
  onChange,
  value,
  type = "text",
  width = "100%",
  marginBlock = "0px",
}) => {
  return (
    <div style={{ width, marginBlock }}>
      {/* لیبل */}
      {label && (
        <label className="block mb-2 text-sm font-medium text-black font-IRANYekanExtra">
          {label}
        </label>
      )}

      {/* کانتینر اینپوت */}
      <div className="border border-inputBorder flex align-middle rounded-md items-center py-[5px] px-[10px] bg-white h-[40px]">
        {icon && <span className="ml-2">{icon}</span>}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="border-none outline-none font-IRANYekanNormal text-base w-full"
        />
      </div>
    </div>
  );
};

InputWithIcon.propTypes = {
  label: PropTypes.string, // تعریف پراپ لیبل
  icon: PropTypes.node,
  placeholder: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  type: PropTypes.string,
  width: PropTypes.string,
  marginTop: PropTypes.string,
};

export default InputWithIcon;
