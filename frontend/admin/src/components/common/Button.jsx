import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseClasses = "min-h-[44px] min-w-[44px] px-6 py-2 rounded-lg font-bold transition-all active:scale-95 flex items-center justify-center gap-2";
    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md",
        secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
        outline: "border-2 border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-600",
        danger: "bg-red-600 text-white hover:bg-red-700",
        ghost: "text-slate-500 hover:bg-slate-100"
    };

    return (
        <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;