import React, { useContext } from 'react';
import { LayoutDashboard, MapPin, Users, Truck, Calendar, LogOut, ChevronRight } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const Sidebar = ({ activeTab = 'Journey Plans' }) => {
    const { user, logout } = useContext(AuthContext);

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard' },
        { icon: MapPin, label: 'Journey Plans' },
        { icon: Users, label: 'Customers' },
        { icon: Truck, label: 'Vehicles' },
        { icon: Calendar, label: 'Reports' },
    ];

    return (
        <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white hidden lg:flex flex-col p-6">
            <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <LayoutDashboard className="w-6 h-6" />
                </div>
                <span className="text-lg font-black tracking-tighter">VAN SALES</span>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.label}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all 
              ${activeTab === item.label ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 mb-6 px-4">
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold">AD</div>
                    <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold truncate">{user?.name}</div>
                        <div className="text-xs text-slate-500 truncate">Administrator</div>
                    </div>
                </div>
                <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-red-400 hover:bg-red-500/10 transition-all">
                    <LogOut className="w-5 h-5" /> Sign Out
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;