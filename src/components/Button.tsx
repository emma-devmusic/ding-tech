import React from "react";

interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary" | "primary-outline";
  size?: "md" | "xl";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}

const variantStyles: Record<string, string> = {
  primary:
    "bg-blue-600 hover:bg-blue-700 text-white border border-transparent",
  secondary:
    "bg-gray-700 hover:bg-gray-800 text-white border border-transparent",
  "primary-outline":
    "bg-transparent border-2 border-blue-600 text-blue-500 hover:bg-gray-900 hover:text-blue-400",
};

const sizeStyles: Record<string, string> = {
  md: "px-4 py-2 text-sm",
  xl: "px-6 py-3 text-base",
};

const Button: React.FC<ButtonProps> = ({ label, variant = "primary", size = "md", onClick, className = "", type = "button" }) => (
  <button
    type={type}
    onClick={onClick}
    className={`rounded-md font-medium transition duration-300 shadow-lg hover:cursor-pointer ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
  >
    {label}
  </button>
);

export default Button;
