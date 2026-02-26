import React, { useState } from 'react';
import {
    LayoutDashboard,
    MapPin,
    Users,
    Truck,
    Calendar,
    ChevronRight,
    LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DashboardShell = ({ children }) => {
    const { user, logout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(true);

    // Determine current active section (mocked visually for now as requested)
    // In a real app we would use location.pathname to determine the active tab

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
                <div className="h-full flex flex-col p-6">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                            <LayoutDashboard className="w-6 h-6" />
                        </div>
                        <span className="text-lg font-black tracking-tighter">VAN SALES</span>
                    </div>

                    <nav className="flex-1 space-y-2">
                        {[
                            { icon: LayoutDashboard, label: 'Dashboard', active: false },
                            { icon: MapPin, label: 'Journey Plans', active: true },
                            { icon: Users, label: 'Customers', active: false },
                            { icon: Truck, label: 'Vehicles', active: false },
                            { icon: Calendar, label: 'Reports', active: false },
                        ].map(item => (
                            <button
                                key={item.label}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${item.active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                            >
                                <item.icon className="w-5 h-5" />
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    <div className="pt-6 border-t border-slate-800">
                        <div className="flex items-center gap-3 mb-6 px-4">
                            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold">
                                {user?.name ? user.name.slice(0, 2).toUpperCase() : 'AD'}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-bold truncate">{user?.name || 'Administrator'}</div>
                                <div className="text-xs text-slate-500 truncate">Administrator</div>
                            </div>
                        </div>
                        <button
                            onClick={logout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-red-400 hover:bg-red-500/10 transition-all"
                        >
                            <LogOut className="w-5 h-5" />
                            Sign Out
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0 overflow-auto">
                <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40">
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 text-slate-600">
                        <LayoutDashboard className="w-6 h-6" />
                    </button>
                    <div className="flex-1 ml-4 lg:ml-0">
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-400">
                            <span>Management</span>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-slate-900">Journey Plans</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:block text-right">
                            <div className="text-sm font-bold text-slate-900">
                                {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}
                            </div>
                        </div>
                    </div>
                </header>

                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardShell;
