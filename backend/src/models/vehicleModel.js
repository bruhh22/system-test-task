const db = require('../config/db');

const Vehicle = {
    getAll: async () => {
        const { rows } = await db.query('SELECT * FROM vehicles ORDER BY vehicle_name ASC');
        return rows;
    }
};

module.exports = Vehicle;