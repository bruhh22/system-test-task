const customerModel = require('../models/customerModel');

/**
 * Handles request to get all customers.
 */
const getCustomers = async (req, res, next) => {
    try {
        const customers = await customerModel.getAllCustomers();
        res.json({ customers });
    } catch (error) {
        next(error);
    }
};

/**
 * Handles request to get specific customer details.
 */
const getCustomerDetails = async (req, res, next) => {
    try {
        const { id } = req.params;
        const customer = await customerModel.getCustomerById(id);

        if (!customer) {
            return res.status(404).json({ message: 'Customer not found' });
        }

        res.json(customer);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getCustomers,
    getCustomerDetails
};