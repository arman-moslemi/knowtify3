import React, { useState } from "react";
import PropTypes from "prop-types";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const InputWithIcon = ({
    label,
    icon,
    placeholder,
    onChange,
    onBlur,  // ✅ Add
    value,
    name,    // ✅ Add
    type = "text",
    h,
    width = "100%",
    marginBlock = "0px",
    iconColor = "gray",
    errorIcon = "#dc313d",
    error, // پیام خطا
    helperText, // متن کمکی جدید
}) => {
    const [isPasswordVisible, setPasswordVisible] = useState(false);

    // تعیین نوع اینپوت برای رمز عبور
    const inputType = type === "password" && isPasswordVisible ? "text" : type;

    return (
        <div style={{ width, marginBlock }}>
            {/* لیبل */}
            {label && (
                <label className="block mb-2 text-sm font-medium text-black font-IRANYekanExtra">
                    {label}
                </label>
            )}

            {/* کانتینر اینپوت */}
            <div
                className={`border flex align-middle rounded-md items-center py-[5px] px-[10px] bg-white  ${h === '27'? "h-[27px]" : "h-[40px]"} ${
                    error ? "border-bronze" : "border-inputBorder"
                }`}
            >
           
                {icon && (
                    <span
                        className="ml-2"
                        style={{
                            color: error ? errorIcon : iconColor,
                        }}
                    >
                        {icon}
                    </span>
                )}

             
                <input
                    name={name}  // ✅ Add this
                    type={inputType}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur} // ✅ Pass blur for Formik validation
                    className="border-none outline-none font-IRANYekanNormal text-sm w-full"
                />

                {/* آیکون چشم برای رمز عبور */}
                {type === "password" && (
                    <span
                        className="cursor-pointer ml-2"
                        onClick={() => setPasswordVisible(!isPasswordVisible)}
                        style={{
                            color: iconColor,
                        }}
                    >
                        {isPasswordVisible ? <FaEyeSlash /> : <FaEye />}
                    </span>
                )}
            </div>

            {/* پیام خطا */}
            {error && (
                <p className="text-bronze font-IRANYekanNormal text-xs mt-1">
                    {error}
                </p>
            )}

            {/* متن کمکی */}
            {helperText && !error && (
                <p className="text-[#929292] font-IRANYekanNormal text-xs mt-1">
                    {helperText}
                </p>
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
    error: PropTypes.string, // پیام خطا
    helperText: PropTypes.string, // متن کمکی
    name: PropTypes.string, // ✅
    onBlur: PropTypes.func, // ✅
};

export default InputWithIcon;
