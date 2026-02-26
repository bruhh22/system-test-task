import React from 'react';
import { Truck, Building2, UserCircle2, Warehouse } from 'lucide-react';
import Input from '../../../components/common/Input';
import Select from '../../../components/common/Select';
import { ROLES } from '../../../constants/roles';

const PlanForm = ({ formData, setFormData, salesUsers, routes, companies, warehouses, vehicles }) => {

    const routeOptions = [
        { value: '', label: 'Select Route' },
        ...(Array.isArray(routes) ? routes.map(r => ({ value: r.id || r.route_id, label: r.name || r.route_name })) : [])
    ];

    const companyOptions = [
        { value: '', label: 'Select Company' },
        ...(Array.isArray(companies) ? companies.map(c => ({ value: c.id || c.company_id, label: c.name || c.company_name })) : [])
    ];

    const warehouseOptions = [
        { value: '', label: 'Select Warehouse' },
        ...(Array.isArray(warehouses) ? warehouses.map(w => ({ value: w.id || w.warehouse_id, label: w.name || w.warehouse_name })) : [])
    ];

    const vehicleOptions = [
        { value: '', label: 'Select Vehicle' },
        ...(Array.isArray(vehicles) ? vehicles.map(v => ({ value: v.id || v.vehicle_id, label: v.name || v.vehicle_name || `${v.make} ${v.model}` })) : [])
    ];

    const employeeOptions = [
        { value: '', label: 'Select primary employee' },
        ...(Array.isArray(salesUsers) ? salesUsers.map(u => ({ value: u.id || u.user_id, label: u.name || u.username })) : [])
    ];

    const handleRouteChange = (e) => {
        const selectedId = e.target.value;
        const selectedRoute = Array.isArray(routes) ? routes.find(r => String(r.id || r.route_id) === String(selectedId)) : null;
        setFormData({
            ...formData,
            routeName: selectedRoute ? (selectedRoute.name || selectedRoute.route_name) : '',
            routeCode: selectedRoute ? (selectedRoute.code || selectedRoute.route_code) : ''
        });
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <div className="col-span-full mb-2">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-blue-600" /> Basic Information
                </h3>
            </div>

            <Select
                label="Route Name *"
                icon={Truck}
                options={routeOptions}
                // value={routes?.find(r => (r.name || r.route_name) === formData.routeName)?.id || routes?.find(r => (r.name || r.route_name) === formData.routeName)?.route_id || ''}
                // onChange={handleRouteChange}
                value={formData.routeId}
                onChange={(e) => {
                    const selectedId = e.target.value;
                    const selectedRoute = Array.isArray(routes)
                        ? routes.find(r => String(r.id || r.route_id) === String(selectedId))
                        : null;

                    setFormData({
                        ...formData,
                        routeId: selectedId,
                        routeName: selectedRoute ? (selectedRoute.name || selectedRoute.route_name) : '',
                        routeCode: selectedRoute ? (selectedRoute.code || selectedRoute.route_code) : ''
                    });
                }}
                className="col-span-full"
            />

            <Input
                label="Route Code *"
                placeholder="Auto-filled from route selection"
                value={formData.routeCode}
                readOnly
                className="bg-slate-50"
                onChange={() => { }}
            />

            <Input
                label="Valid From *"
                type="date"
                value={formData.date}
                onChange={e => setFormData({ ...formData, date: e.target.value })}
            />

            <Input
                label="Valid To *"
                type="date"
                value={formData.validTo}
                onChange={e => setFormData({ ...formData, validTo: e.target.value })}
            />

            <Select
                label="Company *"
                icon={Building2}
                options={companyOptions}
                value={formData.company}
                onChange={e => setFormData({ ...formData, company: e.target.value })}
            />

            <Select
                label="Warehouse"
                icon={Warehouse}
                options={warehouseOptions}
                value={formData.warehouseId}
                onChange={e => setFormData({ ...formData, warehouseId: e.target.value })}
            />

            <Select
                label="Vehicle"
                icon={Truck}
                options={vehicleOptions}
                value={formData.vehicleId}
                onChange={e => setFormData({ ...formData, vehicleId: e.target.value })}
            />

            <div className="col-span-full mt-4 pt-6 border-t border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
                    <UserCircle2 className="w-5 h-5 text-blue-600" /> Assignment
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Select
                        label="Role *"
                        options={[
                            { value: '', label: 'Select role' },
                            { value: ROLES.VAN_SALES_USER, label: 'Van Sales User' }
                        ]}
                        value={formData.role}
                        onChange={e => setFormData({ ...formData, role: e.target.value })}
                    />
                    <Select
                        label="Primary Employee *"
                        options={employeeOptions}
                        value={formData.userId}
                        onChange={e => setFormData({ ...formData, userId: e.target.value })}
                    />
                </div>
            </div>
        </div>
    );
};

export default PlanForm;