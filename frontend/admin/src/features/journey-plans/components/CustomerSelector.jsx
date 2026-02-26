import React, { useState } from 'react';
import { Search, CheckCircle2, Plus } from 'lucide-react';

const CustomerSelector = ({ selectedIds, onToggle, customers }) => {
    const [search, setSearch] = useState('');

    const safeCustomers = Array.isArray(customers) ? customers : [];
    const filtered = safeCustomers.filter(c => {
        const custName = c.customerName || c.customer_name || c.name || '';
        const custCode = c.customerCode || c.customer_code || c.code || '';
        return custName.toLowerCase().includes(search.toLowerCase()) ||
            custCode.toLowerCase().includes(search.toLowerCase());
    });

    return (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h3 className="font-bold text-slate-800">Select Customers</h3>
                        <p className="text-sm text-slate-500">{selectedIds.length} selected for visit</p>
                    </div>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            className="w-full h-10 pl-9 pr-4 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                            placeholder="Search code or name..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto">
                <table className="w-full text-left">
                    <thead className="sticky top-0 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider shadow-sm z-10">
                        <tr>
                            <th className="px-6 py-3">Customer</th>
                            <th className="px-6 py-3">Route</th>
                            <th className="px-6 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filtered.map(cust => {
                            const custId = cust.id || cust.customer_id;
                            const custName = cust.customerName || cust.customer_name || cust.name;
                            const custCode = cust.customerCode || cust.customer_code || cust.code;
                            const route = cust.route || cust.route_name || 'N/A';

                            const isSelected = selectedIds.includes(custId);
                            return (
                                <tr key={custId} className={`hover:bg-slate-50 transition-colors ${isSelected ? 'bg-blue-50/30' : ''}`}>
                                    <td className="px-6 py-4">
                                        <div className="font-semibold text-slate-900">{custName}</div>
                                        <div className="text-xs text-slate-500">{custCode}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{route}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => onToggle(custId)}
                                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all
                        ${isSelected
                                                    ? 'bg-blue-600 text-white shadow-sm'
                                                    : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300'
                                                }
                      `}
                                        >
                                            {isSelected ? <CheckCircle2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                            {isSelected ? 'Added' : 'Add'}
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CustomerSelector;