import express from 'express';
import { 
    placeOrder, 
    getUserOrders, 
    getOrderById, 
    cancelOrder, 
    updateOrderStatus, 
    getAllOrders 
} from '../controllers/orderController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import adminMiddleware from '../middleware/adminMiddleware.js';

const router = express.Router();

// User routes
router.post('/place', authMiddleware, placeOrder);
router.get('/my-orders', authMiddleware, getUserOrders);
router.get('/:orderId', authMiddleware, getOrderById);
router.put('/:orderId/cancel', authMiddleware, cancelOrder);

// Admin routes
router.get('/admin/all-orders', authMiddleware, adminMiddleware, getAllOrders);
router.put('/admin/:orderId/status', authMiddleware, adminMiddleware, updateOrderStatus);

export default router;