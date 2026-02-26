import React from 'react';

const Input = ({ label, icon: Icon, error, className = '', ...props }) => (
    <div className={`flex flex-col gap-1.5 ${className}`}>
        {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
        <div className="relative group">
            {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600" />}
            <input
                className={`w-full min-h-[44px] rounded-lg border-2 bg-white transition-all outline-none 
          ${Icon ? 'pl-11 pr-4' : 'px-4'} 
          ${error ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100'}
        `}
                {...props}
            />
        </div>
        {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
    </div>
);

export default Input;