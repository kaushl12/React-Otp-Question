import React, { forwardRef } from "react";

const Button = forwardRef(({ disabled, children, onClick }, ref) => {
  return (
    <button
      ref={ref}
      disabled={disabled}
      onClick={onClick}
      className={`
        w-full
        py-3
        text-lg
        font-semibold
        rounded-2xl
        transition-all
        duration-200
        outline-none
        focus:ring-2
        focus:ring-blue-400
        focus:ring-offset-2
        ${
          disabled
            ? "bg-blue-200 text-gray-600 cursor-not-allowed"
            : "bg-green-400 text-white hover:bg-green-400 cursor-pointer"
        }
      `}
    >
      {children}
    </button>
  );
});

export default Button;
