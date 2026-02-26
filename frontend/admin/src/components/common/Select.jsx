import React from 'react';
import { ChevronRight } from 'lucide-react';

const Select = ({ label, options, icon: Icon, className = '', ...props }) => (
    <div className={`flex flex-col gap-1.5 ${className}`}>
        {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
        <div className="relative">
            {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />}
            <select
                className={`w-full min-h-[44px] rounded-lg border-2 border-slate-200 bg-white transition-all outline-none 
          focus:border-blue-600 focus:ring-2 focus:ring-blue-100 appearance-none
          ${Icon ? 'pl-11 pr-10' : 'px-4 pr-10'}
        `}
                {...props}
            >
                {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <ChevronRight className="w-5 h-5 rotate-90" />
            </div>
        </div>
    </div>
);

export default Select;
