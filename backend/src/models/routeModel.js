// const db = require('../config/db');

// const getAllRoutes = async () => {
//     const result = await db.query(`
//     SELECT id, route_name, route_code, company, warehouse, vehicle_id
//     FROM routes
//     ORDER BY route_name ASC
//   `);
//     return result.rows;
// };

// module.exports = { getAllRoutes };

const db = require('../config/db');

const Route = {
    // Get all routes with vehicle names
    getAll: async () => {
        const sql = `
            SELECT r.*, v.vehicle_name 
            FROM routes r 
            LEFT JOIN vehicles v ON r.vehicle_id = v.id 
            ORDER BY r.created_at DESC`;
        const { rows } = await db.query(sql);
        return rows;
    },

    // Get unique companies already in the system
    getDistinctCompanies: async () => {
        const { rows } = await db.query('SELECT DISTINCT company FROM routes WHERE company IS NOT NULL');
        return rows.map(r => r.company);
    },

    // Get unique warehouses already in the system
    getDistinctWarehouses: async () => {
        const { rows } = await db.query('SELECT DISTINCT warehouse FROM routes WHERE warehouse IS NOT NULL');
        return rows.map(r => r.warehouse);
    }
};

module.exports = Route;