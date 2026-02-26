const jwt = require('jsonwebtoken');

/**
 * Verifies the JWT from the Authorization header
 */
const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach user info to request
            req.user = {
                id: decoded.id,
                username: decoded.username,
                role: decoded.role
            };

            return next();
        } catch (error) {
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

/**
 * Middleware to restrict access based on user role
 * @param {string} role - Required role (e.g., 'ADMIN', 'VAN_SALES_USER')
 */
const checkRole = (role) => {
    return (req, res, next) => {
        if (req.user && req.user.role === role) {
            next();
        } else {
            res.status(403).json({
                message: `Forbidden: Access restricted to ${role} role only`
            });
        }
    };
};

// Keeping authorize for backward compatibility with other files if needed
module.exports = { protect, checkRole, authorize: checkRole };