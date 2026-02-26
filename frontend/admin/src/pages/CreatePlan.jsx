import React from 'react';
import Sidebar from '../components/layout/Sidebar';
import PlanManager from '../features/journey-plans/PlanManager';
import { ChevronRight } from 'lucide-react';

const CreatePlan = () => {
    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar activeTab="Journey Plans" />

            <main className="flex-1 min-w-0">
                {/* Page Header */}
                <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-400">
                        <span>Management</span>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-slate-900">Create Journey Plan</span>
                    </div>
                    <div className="text-right">
                        <div className="text-sm font-bold text-slate-900">System Test Mode</div>
                        <div className="text-xs text-slate-500 font-medium">Scenario TS-001</div>
                    </div>
                </header>

                {/* Feature Container */}
                <div className="p-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Assign New Route</h1>
                        <p className="text-slate-500 mt-1">Select an employee and define their customer visit sequence.</p>
                    </div>

                    <PlanManager />
                </div>
            </main>
        </div>
    );
};

export default CreatePlan;