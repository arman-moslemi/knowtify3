import React, { useState } from "react";

// تابع برای تولید کد تصادفی (6 رقمی)
const generateSecurityCode = () => {
  const code = Math.floor(100000 + Math.random() * 900000); // تولید کد 6 رقمی
  return code;
};

const SecurityCodeInput = () => {
  const [securityCode, setSecurityCode] = useState(""); // ذخیره کد وارد شده
  const [generatedCode, setGeneratedCode] = useState(generateSecurityCode()); // ذخیره کد امنیتی

  // تابع برای رفرش کردن کد امنیتی
  const handleRefreshCode = () => {
    setGeneratedCode(generateSecurityCode());
  };

  // تابع برای مدیریت تغییرات اینپوت
  const handleChange = (e) => {
    setSecurityCode(e.target.value);
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl mb-4">Verify Security Code</h2>

      {/* اینپوت کد امنیتی */}
      <div className="mb-4">
        <label htmlFor="securityCode" className="block mb-2 text-sm font-medium text-gray-700">
          Verification Code
        </label>
        <div className="flex items-center border border-gray-300 rounded-md">
          <input
            id="securityCode"
            type="text"
            value={securityCode}
            onChange={handleChange}
            maxLength={6}
            placeholder="Enter the 6-digit code"
            className="border-none outline-none font-IRANYekanNormal text-base w-full py-2 px-3"
          />
          <button
            onClick={handleRefreshCode}
            className="px-4 py-2 bg-blue-500 text-white rounded-md ml-2"
          >
            Refresh Code
          </button>
        </div>
      </div>

      {/* نمایش کد تولید شده برای تست */}
      <div className="text-sm text-gray-500">
        <strong>Generated Code:</strong> {generatedCode}
      </div>
    </div>
  );
};

export default SecurityCodeInput;
