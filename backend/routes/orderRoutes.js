
const express = require('express');
const router = express.Router();

const orderController = require('../controllers/orderController')

const { authMiddleware } = require('../middlewares/authMiddleware')
const { isAdmin } = require('../middlewares/adminMiddleware')

router.post('/place', authMiddleware, orderController.placeOrder)
router.get('/my-orders', authMiddleware, orderController.getMyOrders)
router.get('/single/:id', authMiddleware, orderController.getOrderById)
router.put('/status/:id', authMiddleware, isAdmin, orderController.updateOrderStatus)
router.post('/cancel/:id', authMiddleware, orderController.cancelOrder)
router.get('/all-orders', authMiddleware, isAdmin, orderController.getAllOrders)

module.exports = router;
