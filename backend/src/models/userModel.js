const db = require('../config/db');

const findByUsername = async (username) => {
    const result = await db.query(
        'SELECT * FROM users WHERE username = $1',
        [username]
    );
    return result.rows[0];
};

const getAllSalesUsers = async () => {
    const result = await db.query(
        "SELECT id, username, full_name FROM users WHERE role = 'VAN_SALES_USER'"
    );
    return result.rows;
};

module.exports = { findByUsername, getAllSalesUsers };