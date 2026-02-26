const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, authorize('ADMIN'), async (req, res) => {
    try {
        const { role } = req.query;

        let query = 'SELECT id, username, full_name, role FROM users';
        let values = [];

        if (role) {
            query += ' WHERE role = $1';
            values.push(role);
        }

        const result = await db.query(query, values);
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;