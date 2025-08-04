const express = require('express');
const router = express.Router();
const {
    createProduct,
    getAllProducts,
    getProductsByCategory,
    getProductsBySubcategory,
    getProductById,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');

// Create a new product
router.post('/', createProduct);

// Get all products
router.get('/', getAllProducts);

// Get products by category
router.get('/category/:categoryId', getProductsByCategory);

// Get products by subcategory
router.get('/subcategory/:subcategoryId', getProductsBySubcategory);

// Get a single product by ID
router.get('/:id', getProductById);

// Update a product
router.put('/:id', updateProduct);

// Delete a product
router.delete('/:id', deleteProduct);

module.exports = router;