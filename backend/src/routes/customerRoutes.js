const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');
const { protect } = require('../middleware/authMiddleware');

// All customer routes require a valid JWT
router.use(protect);

// GET /api/customers - List all customers for Admin selection
router.get('/', customerController.getCustomers);

// GET /api/customers/:id - Get details for a specific customer (Mobile Detail View)
router.get('/:id', customerController.getCustomerDetails);

module.exports = router;