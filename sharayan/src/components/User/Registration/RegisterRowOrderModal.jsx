import { useState } from "react";

const RegisterRowOrderModal = ({ setDays }) => {

    const handleChange = (value) => {
        if (value === "monthly") setDays(30);
        if (value === "quarterly") setDays(90);
        if (value === "yearly") setDays(365);
    };

    return (
        <div className="px-[20px] pb-[24px] pt-[26px]">
            <div className="flex justify-between items-center mb-5">
                <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input
                        className="w-[15px] h-[15px] ml-[15px]"
                        type="radio"
                        name="plan"
                        value="monthly"
                        onChange={(e) => handleChange(e.target.value)}
                    />
                    ماهیانه
                </label>
                <div>
                    <p className="font-IRANYekanBold text-[15px]">125000 تومان</p>
                </div>
            </div>

            <div className="flex justify-between items-center mb-5">
                <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input
                        className="w-[15px] h-[15px] ml-[15px]"
                        type="radio"
                        name="plan"
                        value="quarterly"
                        onChange={(e) => handleChange(e.target.value)}
                    />
                    سه ماهه
                </label>
                <div>
                    <p className="font-IRANYekanBold text-[15px]">225000 تومان</p>
                </div>
            </div>

            <div className="flex justify-between items-center">
                <label className="flex items-center justify-center font-IRANYekanBold text-[15px]">
                    <input
                        className="w-[15px] h-[15px] ml-[15px]"
                        type="radio"
                        name="plan"
                        value="yearly"
                        onChange={(e) => handleChange(e.target.value)}
                    />
                    سالیانه
                </label>
                <div className="flex flex-col items-end">
                    <div className="flex -mb-[5px]">
                        <div className="w-[29px] h-[17px] bg-redBg rounded-[50px] flex items-center justify-center ml-[3px]">
                            <p className="text-[12px] font-IRANYekanBold text-white">20%</p>
                        </div>
                        <p className="text-gray2 text-[14px] line-through font-IRANYekanBold">
                            225000 تومان
                        </p>
                    </div>
                    <p className="font-IRANYekanBold text-[15px]">225000 تومان</p>
                </div>
            </div>

            {/* debug: show selected days */}
            {/* {days && (
                <p className="mt-4 text-sm font-IRANYekanBold text-mainColor">
                    انتخاب شما: {days} روز
                </p>
            )} */}
        </div>
    );
};

export default RegisterRowOrderModal;