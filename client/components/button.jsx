
import React from "react";

const Button = ({ children, onClick, className = "", type = "button", disabled = false }) => (
  <button
    type={type}
    className={`px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition ${className}`}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
);

export default Button;
