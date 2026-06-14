
const express = require('express');
const router = express.Router();

const cartController = require('../controllers/cartController')
const {authMiddleware} = require('../middlewares/authMiddleware')

router.post('/add', authMiddleware, cartController.addToCart)
router.get('/user', authMiddleware, cartController.getCart)
router.post('/remove', authMiddleware, cartController.removeItem)
router.post('/clear', authMiddleware, cartController.clearCart)

module.exports = router;