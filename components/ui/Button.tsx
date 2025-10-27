import React from 'react';
import Loader from './Loader';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', isLoading = false, ...props }) => {
  const baseClasses = "btn rounded-lg py-2.5 px-6 font-semibold transition-all duration-200 ease-in-out inline-flex items-center justify-center cursor-pointer border disabled:cursor-not-allowed disabled:opacity-60";
  
  const variantClasses = {
    primary: "bg-[--primary-color] text-white border-transparent hover:bg-[--primary-color-dark] disabled:bg-[--primary-color-light]",
    secondary: "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]}`} {...props} disabled={isLoading || props.disabled}>
      {isLoading ? <Loader /> : children}
    </button>
  );
};

export default Button;