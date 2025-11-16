import React from "react";

const Input = ({ type = "text", placeholder, value, onChange }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="
        w-80                
        px-6 py-3          
        rounded-2xl         
        text-white 
        bg-blue-500         
        placeholder-gray-400
        outline-none border-none
        focus:ring-2 focus:ring-blue-400  
        transition-all duration-200
        
      "
    />
  );
};

export default Input;
