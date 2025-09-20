import React, { useState } from "react";
import PropTypes from "prop-types";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const InputWithIcon = ({
  label,
  icon,
  placeholder,
  onChange,
  onBlur,
  value,
  name,
  type = "text",
  h,
  width = "100%",
  marginBlock = "0px",
  iconColor = "gray",
  errorIcon = "#dc313d",
  error,
  helperText,
  // ✅ فقط همین یکی اضافه شد
  rtl = true, // پیش‌فرض: فارسی/RTL تا رفتار فعلی‌ت حفظ شود
}) => {
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const inputType = type === "password" && isPasswordVisible ? "text" : type;

  const spanMargin = rtl ? "ml-2" : "mr-2";

  return (
    <div style={{ width, marginBlock }}>
      {label && (
        <label className={`block mb-2 text-sm font-medium text-black font-IRANYekanBold`}>
          {label}
        </label>
      )}

      <div
        className={`border flex align-middle rounded-md items-center py-[5px] px-[10px] bg-white
          ${h === "27" ? "h-[27px]" : "h-[40px]"}
          ${error ? "border-bronze" : "border-inputBorder"}`}
      >
        {icon && (
          <span
            className={spanMargin}   
            style={{ color: error ? errorIcon : iconColor }}
          >
            {icon}
          </span>
        )}

        <input
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`border-none outline-none  text-sm w-full ${rtl? "font-IRANYekanNormal" : "font-EnglishFont"}`}
        />

        {type === "password" && (
          <span
            className={`cursor-pointer ${spanMargin}`}  
            onClick={() => setPasswordVisible(!isPasswordVisible)}
            style={{ color: iconColor }}
          >
            {isPasswordVisible ? <FaEyeSlash /> : <FaEye />}
          </span>
        )}
      </div>

      {error && <p className={`text-bronze font-IRANYekanNormal text-xs mt-1 ${rtl? "font-IRANYekanNormal" : "font-EnglishFont"}`}>{error}</p>}
      {helperText && !error && (
        <p className={`text-[#929292]  text-xs mt-1 ${rtl? "font-IRANYekanNormal" : "font-EnglishFont"}`}>{helperText}</p>
      )}
    </div>
  );
};

InputWithIcon.propTypes = {
  label: PropTypes.string,
  icon: PropTypes.node,
  placeholder: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  type: PropTypes.string,
  width: PropTypes.string,
  marginBlock: PropTypes.string,
  iconColor: PropTypes.string,
  errorIcon: PropTypes.string,
  error: PropTypes.string,
  helperText: PropTypes.string,
  name: PropTypes.string,
  onBlur: PropTypes.func,
  rtl: PropTypes.bool, // ✅
};

export default InputWithIcon;
