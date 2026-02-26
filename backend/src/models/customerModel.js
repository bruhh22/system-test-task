const db = require('../config/db');

/**
 * Fetches all customers from the database.
 * Used by Admin for Journey Plan creation.
 */
const getAllCustomers = async () => {
    const result = await db.query(
        'SELECT * FROM customers ORDER BY name ASC'
    );
    return result.rows;
};

/**
 * Fetches a single customer by their ID.
 * Used by Mobile app for detailed customer view (FR-4).
 */
const getCustomerById = async (id) => {
    const result = await db.query(
        'SELECT * FROM customers WHERE id = $1',
        [id]
    );
    return result.rows[0];
};

module.exports = {
    getAllCustomers,
    getCustomerById
};