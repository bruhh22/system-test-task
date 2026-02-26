import React from 'react';
import DashboardShell from '../components/layout/DashboardShell';
import PlanManager from '../features/journey-plans/PlanManager';

const Dashboard = () => {
    return (
        <DashboardShell>
            <PlanManager />
        </DashboardShell>
    );
};

export default Dashboard;