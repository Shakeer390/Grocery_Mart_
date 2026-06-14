
const express = require('express');
const router = express.Router();

const productController = require('../controllers/productController')

const {authMiddleware} = require('../middlewares/authMiddleware.js')
const {isAdmin} = require('../middlewares/adminMiddleware.js')

router.post('/add', authMiddleware, isAdmin, productController.addProduct)
router.get('/', productController.getProducts)
router.get('/:id', productController.getProductById)
router.put('/:id', authMiddleware, isAdmin, productController.updateProduct)
router.delete('/:id', authMiddleware, isAdmin, productController.deleteProduct)

module.exports = router;