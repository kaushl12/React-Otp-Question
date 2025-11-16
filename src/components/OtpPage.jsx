import React, { useEffect, useRef, useState } from "react";
import Button from "./Button";

const OtpPage = ({ length = 6, onSubmit }) => {
  const inputRefs = useRef([]);
  const submitRef = useRef(null);

  const [otp, setOtp] = useState(new Array(length).fill(""));
  const [disabled, setDisabled] = useState(true);

  const updateDisabled = (arr) => {
    const isIncomplete = arr.includes("");
    setDisabled(isIncomplete);

    if (!isIncomplete) {
      submitRef.current?.focus();
    }
  };

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleOnChange = (value, index) => {
    const digit = value.slice(-1);
    if (!/^[0-9]$/.test(digit) && value !== "") return;

    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);
    updateDisabled(newOtp);

    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const onBack = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();

      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
        updateDisabled(newOtp);
        return;
      }

      if (index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
        updateDisabled(newOtp);
        inputRefs.current[index - 1]?.focus();
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const onHandlePaste = (e) => {
    const pasted = (e.clipboardData || window.clipboardData).getData("text");
    const digits = pasted.replace(/\D/g, "").slice(0, length).split("");
    if (digits.length === 0) return;

    e.preventDefault();

    const newOtp = [...otp];
    for (let i = 0; i < length; i++) {
      newOtp[i] = digits[i] ?? "";
    }

    setOtp(newOtp);
    updateDisabled(newOtp);

    const firstEmpty = newOtp.findIndex((v) => v === "");
    const focusIndex = firstEmpty === -1 ? length - 1 : firstEmpty;
    inputRefs.current[focusIndex]?.focus();

    if (!newOtp.includes("") && onSubmit) {
      onSubmit(newOtp.join(""));
    }
  };

  const handleSubmit = () => {
    if (!disabled && onSubmit) {
      onSubmit(otp.join(""));
    }
  };

  return (
  <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">

    <h1 className="text-4xl font-bold text-gray-900 mb-10">
      Welcome to DevArena
    </h1>

    <div className="w-full max-w-3xl bg-white rounded-[40px] border-2 border-black shadow-xl p-8 flex justify-center items-center">

      <div className="w-full max-w-md bg-white rounded-3xl  p-10 text-center space-y-5">

        <div className="flex justify-center gap-4 mt-2">
          {otp.map((_, index) => (
            <input
              key={index}
              type="text"
              ref={(el) => (inputRefs.current[index] = el)}
              value={otp[index]}
              onChange={(e) => handleOnChange(e.target.value, index)}
              onKeyDown={(e) => onBack(e, index)}
              onPaste={onHandlePaste}
              className="w-12 h-14 text-center text-xl font-semibold 
              bg-gray-100 border-2 border-gray-300 rounded-xl outline-none
              focus:border-blue-600 focus:bg-white shadow-sm 
              transition-all duration-150"
            />
          ))}
        </div>

        <p className="text-gray-500 text-sm">Enter The OTP to Login</p>

        <Button
          ref={submitRef}
          disabled={disabled}
          onClick={handleSubmit}
        >
          Login
        </Button>

        <p className="text-gray-500 text-xs mt-2 leading-relaxed">
          By proceeding, you agree to our Terms and Privacy Policy.<br />
          All Rights Reserved © 2025 
        </p>

      </div>

    </div>
  </div>
);

};

export default OtpPage;
