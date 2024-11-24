import React, {useState} from "react";
import PropTypes from "prop-types";
import {FaEye, FaEyeSlash} from "react-icons/fa";

const InputWithIcon = ({
    label,
    icon,
    placeholder,
    onChange,
    value,
    type = "text",
    width = "100%",
    marginBlock = "0px",
    iconColor = "gray"
}) => {
    const [isPasswordVisible,
        setPasswordVisible] = useState(false);

    // تعیین نوع اینپوت برای رمز عبور
    const inputType = type === "password" && isPasswordVisible
        ? "text"
        : type;

    return (
        <div style={{
            width,
            marginBlock
        }}>
            {/* لیبل */}
            {label && (
                <label
                    className="block mb-2 text-sm font-medium text-black font-IRANYekanExtra">
                    {label}
                </label>
            )}

            {/* کانتینر اینپوت */}
            <div
                className="border border-inputBorder flex align-middle rounded-md items-center py-[5px] px-[10px] bg-white h-[40px]">
                {/* آیکون سمت چپ */}
                {icon && (
                    <span
                        className="ml-2"
                        style={{
                        color: iconColor
                    }}>
                        {icon}
                    </span>
                )}

                {/* اینپوت */}
                <input
                    type={inputType}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className="border-none outline-none font-IRANYekanNormal text-sm w-full"/> {/* آیکون چشم برای رمز عبور */}
                {type === "password" && (
                    <span
                        className="cursor-pointer ml-2"
                        onClick={() => setPasswordVisible(!isPasswordVisible)}
                        style={{
                        color: iconColor
                    }}>
                        {isPasswordVisible
                            ? <FaEyeSlash/>
                            : <FaEye/>}
                    </span>
                )}
            </div>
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
    marginTop: PropTypes.string,
    iconColor: PropTypes.string, // تعریف پراپ رنگ آیکون
};

export default InputWithIcon;
