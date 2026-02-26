// const routeModel = require('../models/routeModel');

// const getRoutes = async (req, res, next) => {
//     try {
//         const routes = await routeModel.getAllRoutes();
//         res.json(routes);
//     } catch (err) {
//         next(err);
//     }
// };

// module.exports = { getRoutes };

const Route = require('../models/routeModel');
const Vehicle = require('../models/vehicleModel');

exports.getRoutes = async (req, res, next) => {
    try {
        const routes = await Route.getAll();
        res.json(routes);
    } catch (error) { next(error); }
};

exports.getCompanies = async (req, res, next) => {
    try {
        const companies = await Route.getDistinctCompanies();
        // If empty, return your test company
        //res.json(companies.length ? companies : ['FreshFoods', 'Alpha Corp']);

        const formatted = companies.length
            ? companies.map(c => ({
                id: c,
                name: c
            }))
            : [
                { id: 'FreshFoods', name: 'FreshFoods' },
                { id: 'Alpha Corp', name: 'Alpha Corp' }
            ];



        res.json(formatted);
    } catch (error) { next(error); }
};

exports.getWarehouses = async (req, res, next) => {
    try {
        const warehouses = await Route.getDistinctWarehouses();
        //res.json(warehouses.length ? warehouses : ['Main-WH', 'North-WH', 'South-WH']);
        const formatted = warehouses.length
            ? warehouses.map(w => ({
                id: w,
                name: w
            }))
            : [
                { id: 'Main-WH', name: 'Main-WH' },
                { id: 'North-WH', name: 'North-WH' }
            ];
        res.json(formatted);
    } catch (error) { next(error); }
};

exports.getVehicles = async (req, res, next) => {
    try {
        const vehicles = await Vehicle.getAll();
        res.json(vehicles);
    } catch (error) { next(error); }
};