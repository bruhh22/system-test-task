import api from './apiConfig';

export const getCustomers = async () => {
    const response = await api.get('/customers');
    return response.data.customers;
};

export const getSalesUsers = async () => {
    const response = await api.get('/users?role=VAN_SALES_USER');
    return response.data;
};

export const getRoutes = async () => {
    const response = await api.get('/routes');
    return response.data;
};

export const getCompanies = async () => {
    const response = await api.get('/routes/companies');
    return response.data;
};

export const getWarehouses = async () => {
    const response = await api.get('/routes/warehouses');
    return response.data;
};

export const getVehicles = async () => {
    const response = await api.get('/routes/vehicles');
    return response.data;
};

// export const createJourneyPlan = async (planData) => {
//     const payload = {
//         route_name: planData.routeName,
//         route_code: planData.routeCode,
//         company: planData.company,
//         vehicle_id: planData.vehicleId,
//         warehouse_id: planData.warehouseId,
//         user_id: planData.userId,
//         route_customers: planData.customerIds,
//         scheduled_date: planData.date,
//         valid_to: planData.validTo
//     };

//     const response = await api.post('/plans', payload);
//     return response.data;
// };

export const createJourneyPlan = async (planData) => {
    const payload = {
        routeId: planData.routeId,
        scheduledDate: planData.date
    };

    const response = await api.post('/plans', payload);
    return response.data;
};