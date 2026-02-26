const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware/errorMiddleware');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const planRoutes = require('./routes/planRoutes');
const customerRoutes = require('./routes/customerRoutes');
const userRoutes = require('./routes/userRoutes');
const routeRoutes = require('./routes/routeRoutes');

const app = express();

// Standard Middleware
app.use(cors({
    origin: 'http://localhost:3000', // Your Vite Dev Server URL
    credentials: true
}));
app.use(express.json());

// Routes Mounting
app.use('/api/auth', authRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/users', userRoutes);
//app.use('/api/routes', routeRoutes);
app.use('/api/routes', routeRoutes);

// Health Check for monitoring
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', message: 'Van Sales API is running' });
});

// Global Error Handler (Must be last)
app.use(errorHandler);

module.exports = app;