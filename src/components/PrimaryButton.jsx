import React from 'react';

const PrimaryButton = ({ children, onClick, disabled = false, className = '', variant = 'default' }) => {
  const baseClasses = "px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50";
  
  const variants = {
    default: "bg-gradient-to-r from-primary to-accent text-white hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;