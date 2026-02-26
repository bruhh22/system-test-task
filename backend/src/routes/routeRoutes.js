// const express = require('express');
// const router = express.Router();
// const { protect, authorize } = require('../middleware/authMiddleware');
// const routeController = require('../controllers/routeController');

// //router.get('/', protect, authorize('ADMIN'), routeController.getRoutes);

// module.exports = router;

const express = require('express');
const router = express.Router();
const routeController = require('../controllers/routeController');
const { protect, checkRole, authorize } = require('../middleware/authMiddleware');

// All these are typically Admin-only for setup
router.get('/', protect, authorize('ADMIN'), routeController.getRoutes);
router.get('/companies', protect, authorize('ADMIN'), routeController.getCompanies);
router.get('/warehouses', protect, authorize('ADMIN'), routeController.getWarehouses);
router.get('/vehicles', protect, authorize('ADMIN'), routeController.getVehicles);

module.exports = router;