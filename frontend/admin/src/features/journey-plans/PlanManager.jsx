import React, { useState, useEffect } from 'react';
import { Truck, CheckCircle2, ChevronRight, AlertCircle, Loader2, Calendar } from 'lucide-react';
import { getCustomers, getSalesUsers, getRoutes, getCompanies, getWarehouses, getVehicles, createJourneyPlan } from '../../api/planService';
import PlanForm from './components/PlanForm';
import CustomerSelector from './components/CustomerSelector';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const MANDATORY_FIELDS = ['routeName', 'routeCode', 'date', 'validTo', 'company', 'role'];

const PlanManager = () => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [customers, setCustomers] = useState([]);
    const [salesUsers, setSalesUsers] = useState([]);
    const [routes, setRoutes] = useState([]);
    const [companies, setCompanies] = useState([]);
    const [warehouses, setWarehouses] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        routeName: '',
        routeCode: '',
        company: '',
        vehicleId: '',
        warehouseId: '',
        date: new Date().toISOString().split('T')[0],
        validTo: '',
        userId: '',
        role: '',
        customerIds: []
    });

    useEffect(() => {
        const loadData = async () => {
            try {
                const [custRes, userRes, routeRes, companyRes, whRes, vehRes] = await Promise.all([
                    getCustomers(),
                    getSalesUsers(),
                    getRoutes(),
                    getCompanies(),
                    getWarehouses(),
                    getVehicles()
                ]);
                setCustomers(custRes);
                setSalesUsers(userRes);
                setRoutes(routeRes);
                setCompanies(companyRes);
                setWarehouses(whRes);
                setVehicles(vehRes);
            } catch (err) {
                setError('Failed to load required data. Please check your connection.');
                console.error(err);
            } finally {
                setInitialLoading(false);
            }
        };
        loadData();
    }, []);

    const isMandatoryComplete = () => {
        return MANDATORY_FIELDS.every(field => {
            const val = formData[field];
            return val !== undefined && val !== null && String(val).trim() !== '';
        });
    };

    const handleNext = () => {
        if (step === 1 && !isMandatoryComplete()) {
            setError('Please fill in all mandatory fields (marked with *) before proceeding.');
            return;
        }
        setError(null);
        setStep(s => s + 1);
    };

    const handleToggleCustomer = (id) => {
        setFormData(prev => {
            const exists = prev.customerIds.includes(id);
            return {
                ...prev,
                customerIds: exists
                    ? prev.customerIds.filter(i => i !== id)
                    : [...prev.customerIds, id]
            };
        });
    };

    const handleSubmit = async () => {
        if (!formData.userId || formData.customerIds.length === 0 || !isMandatoryComplete()) {
            setError("Please complete all required fields and select at least one customer.");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await createJourneyPlan(formData);
            setSuccess(true);
        } catch (err) {
            setError("Failed to create journey plan. " + (err.response?.data?.message || err.message || 'Unknown error'));
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <Loader2 className="w-10 h-10 animate-spin mb-4 text-blue-600" />
                <p>Loading module data...</p>
            </div>
        );
    }

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Journey Plan Activated!</h2>
                <p className="text-slate-600 max-w-md mx-auto mb-8">
                    The schedule has been successfully assigned to {salesUsers.find(u => (u.id || u.user_id) == formData.userId)?.name || 'the employee'}.
                    They will see it on their mobile app immediately.
                </p>
                <Button onClick={() => window.location.reload()} variant="primary">
                    Create Another Plan
                </Button>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            {/* Stepper */}
            <div className="flex items-center justify-center space-x-4 mb-8 overflow-x-auto pb-4 no-scrollbar">
                {[
                    { step: 1, label: 'Basic Information' },
                    { step: 2, label: 'Customers' },
                    { step: 3, label: 'Schedule' },
                    { step: 4, label: 'Review' }
                ].map((item, idx) => (
                    <React.Fragment key={item.step}>
                        <div className={`flex items-center gap-3 shrink-0`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all
                ${step >= item.step ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-slate-300 text-slate-400'}
              `}>
                                {step > item.step ? <CheckCircle2 className="w-5 h-5" /> : item.step}
                            </div>
                            <span className={`text-sm font-semibold whitespace-nowrap ${step >= item.step ? 'text-slate-900' : 'text-slate-400'}`}>
                                {item.label}
                            </span>
                        </div>
                        {idx < 3 && <div className="w-12 h-0.5 bg-slate-200 shrink-0" />}
                    </React.Fragment>
                ))}
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Route Information</h1>
                <div className="flex items-center gap-4 bg-white p-1 rounded-full border border-slate-200">
                    <span className="pl-4 text-sm font-bold text-slate-500">Status: <span className="text-green-600 uppercase ml-1">Active</span></span>
                    <div className="w-12 h-6 bg-green-600 rounded-full flex items-center justify-end px-1">
                        <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                </div>
            </div>

            {error && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-700 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}

            {step === 1 && (
                <PlanForm
                    formData={formData}
                    setFormData={setFormData}
                    salesUsers={salesUsers}
                    routes={routes}
                    companies={companies}
                    warehouses={warehouses}
                    vehicles={vehicles}
                />
            )}

            {step === 2 && (
                <div className="space-y-6">
                    <CustomerSelector
                        customers={customers}
                        selectedIds={formData.customerIds}
                        onToggle={handleToggleCustomer}
                    />

                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div className="text-sm text-blue-800">
                            <span className="font-bold">Pro Tip:</span> Add at least 5 customers to ensure a full day of field activity. You've added {formData.customerIds.length} so far.
                        </div>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="bg-white p-8 rounded-xl border border-slate-200 text-center space-y-4">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                        <Calendar className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-bold">Plan Scheduling</h3>
                    <p className="text-slate-500 max-w-md mx-auto">
                        Confirm the date and sequence. The Van Sales User will be notified on {formData.date}.
                    </p>
                    <Input
                        type="datetime-local"
                        label="Activation Time"
                        className="max-w-xs mx-auto text-left"
                        defaultValue={new Date().toISOString().slice(0, 16)}
                    />
                </div>
            )}

            <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                <Button
                    variant="outline"
                    onClick={() => setStep(s => Math.max(1, s - 1))}
                    disabled={step === 1}
                >
                    Back
                </Button>

                {step < 3 ? (
                    <Button onClick={handleNext}>
                        Continue <ChevronRight className="w-4 h-4" />
                    </Button>
                ) : (
                    <Button onClick={handleSubmit} disabled={loading}>
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                        {loading ? 'Processing...' : 'Activate Journey Plan'}
                    </Button>
                )}
            </div>
        </div>
    );
};

export default PlanManager;