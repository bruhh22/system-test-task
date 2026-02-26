// const db = require('../config/db');
// const planModel = require('../models/planModel');

// const handleCreatePlan = async (req, res, next) => {
//     try {
//         const { userId, scheduledDate, customerIds } = req.body;

//         console.log("REQ BODY:", req.body);

//         if (!customerIds || customerIds.length === 0) {
//             return res.status(400).json({ message: 'At least one customer is required for a plan' });
//         }

//         const planId = await planModel.createPlanTransaction(userId, scheduledDate, customerIds);
//         res.status(201).json({ message: 'Journey Plan created successfully', planId });
//     } catch (error) {
//         next(error);
//     }
// };

// const handleGetAllPlans = async (req, res, next) => {
//     try {
//         const result = await db.query(`
//             SELECT jp.id, jp.scheduled_date, u.username
//             FROM journey_plans jp
//             JOIN users u ON jp.user_id = u.id
//             ORDER BY jp.scheduled_date DESC
//         `);

//         res.json(result.rows);
//     } catch (error) {
//         next(error);
//     }
// };

// const handleGetMyPlan = async (req, res, next) => {
//     try {
//         const planData = await planModel.getTodayPlanForUser(req.user.id);

//         // TS-006: Return clean response for empty state
//         if (!planData || planData.length === 0) {
//             return res.json({
//                 message: 'No journey plan assigned for today',
//                 customers: []
//             });
//         }

//         res.json({
//             plan_id: planData[0].plan_id,
//             scheduled_date: planData[0].scheduled_date,
//             customers: planData.map(item => ({
//                 id: item.customer_id,
//                 name: item.name,
//                 code: item.code,
//                 address: item.address,
//                 contact: item.contact_number,
//                 location: item.location_info,
//                 status: item.visit_status,
//                 sequence: item.sequence_order
//             }))
//         });
//     } catch (error) {
//         next(error);
//     }
// };

// module.exports = { handleCreatePlan, handleGetMyPlan, handleGetAllPlans };

const planModel = require('../models/planModel');

const createPlan = async (req, res, next) => {
    try {
        const { routeId, scheduledDate } = req.body;

        if (!routeId || !scheduledDate) {
            return res.status(400).json({ message: 'routeId and scheduledDate are required' });
        }

        const planId = await planModel.createPlan(routeId, scheduledDate);
        res.status(201).json({
            message: 'Journey Plan activated for route',
            planId
        });
    } catch (error) {
        // Handle unique constraint (one plan per route per day)
        if (error.code === '23505') {
            return res.status(400).json({ message: 'A plan already exists for this route on this date' });
        }
        next(error);
    }
};

const handleGetMyPlan = async (req, res, next) => {
    try {
        const planData = await planModel.getTodayPlanForUser(req.user.id);

        if (!planData || planData.length === 0) {
            return res.json({
                message: 'No journey plan assigned for today',
                customers: []
            });
        }

        res.json({
            plan_id: planData[0].plan_id,
            route_name: planData[0].route_name,
            vehicle: planData[0].vehicle_name,
            scheduled_date: planData[0].scheduled_date,
            customers: planData.map(item => ({
                id: item.customer_id,
                name: item.customer_name,
                code: item.customer_code,
                address: item.address,
                contact_no: item.contact_no,
                sequence: item.sequence_order,
                status: item.status,
                notes: item.notes
            }))
        });
    } catch (error) {
        next(error);
    }
};

const updateVisitStatus = async (req, res, next) => {
    try {
        const customerId = req.params.id;
        const { status, notes, planId } = req.body;

        if (!customerId || !status || !planId) {
            return res.status(400).json({ message: 'customerId, planId, and status are required' });
        }

        const visitId = await planModel.logVisit(planId, customerId, status, notes);

        res.json({
            message: 'Visit status updated successfully',
            visitId,
            status
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { createPlan, handleGetMyPlan, updateVisitStatus };