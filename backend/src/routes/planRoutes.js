const express = require('express');
const router = express.Router();
const planController = require('../controllers/planController');
const { protect, checkRole } = require('../middleware/authMiddleware');

// Admin only: Create a plan
router.post('/', protect, checkRole('ADMIN'), planController.createPlan);

// User/Admin: Get today's plan
router.get('/today', protect, planController.handleGetMyPlan);

// Mobile user: Mark visit as complete/add notes
router.patch('/item/:id', protect, planController.updateVisitStatus);

module.exports = router;