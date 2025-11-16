import React, { useRef, useState } from "react";
import Button from "./Button";

const Otp2 = ({ length = 6, onSubmit }) => {
  const inputRefs = useRef([]);
  const [otp, setOtp] = useState(new Array(length).fill(""));
  const [disabled, setDisabled] = useState(true);

  const updateDisabled = (arr) => setDisabled(arr.some((v) => v === ""));

  const handleChange = (value, index) => {
    // accept only one digit 0-9
    const digit = value.replace(/\D/g, "").slice(0, 1);
    if (value === "" || /^[0-9]$/.test(digit)) {
      const newOtp = [...otp];
      newOtp[index] = digit;
      setOtp(newOtp);
      updateDisabled(newOtp);

      // move to next if we entered a digit
      if (digit && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();

      // If current has a value: clear it (do NOT move left)
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
        updateDisabled(newOtp);
        return;
      }

      // If current is empty and there's a previous box:
      if (index > 0) {
        const prevIndex = index - 1;
        // Clear previous and move focus to it in single press
        const newOtp = [...otp];
        newOtp[prevIndex] = "";
        setOtp(newOtp);
        updateDisabled(newOtp);

        inputRefs.current[prevIndex]?.focus();
      }
    }

    // Optional: allow ArrowLeft / ArrowRight navigation
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Support paste of full OTP
  const handlePaste = (e) => {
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

    // focus next empty or last
    const firstEmpty = newOtp.findIndex((v) => v === "");
    const focusIndex = firstEmpty === -1 ? length - 1 : firstEmpty;
    inputRefs.current[focusIndex]?.focus();

    // auto-submit if full and onSubmit provided
    if (!newOtp.some((v) => v === "") && onSubmit) {
      onSubmit(newOtp.join(""));
    }
  };

  const handleSubmit = () => {
    if (!disabled && onSubmit) {
      onSubmit(otp.join(""));
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-center">
        {otp.map((val, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            value={val}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            maxLength={1}
            type="text"
            inputMode="numeric"
            className="m-1 w-[43px] h-[50px] rounded-2xl text-center bg-blue-500 text-white outline-none p-4 no-spinner text-xl focus:bg-blue-600 transition-all duration-200"
          />
        ))}
      </div>

      <Button disabled={disabled} onClick={handleSubmit}>
        Verify OTP from 2
      </Button>
    </div>
  );
};

export default Otp2;
