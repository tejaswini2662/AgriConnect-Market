const express = require('express');
const { getProducts, getProductById, createProduct, deleteProduct } = require('../controllers/productController');
const { protect, farmerOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(getProducts).post(protect, farmerOnly, createProduct);
router.route('/:id').get(getProductById).delete(protect, farmerOnly, deleteProduct);

module.exports = router;
