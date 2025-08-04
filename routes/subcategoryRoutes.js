const express = require('express');
const router = express.Router();
const {
    createSubcategory,
    getAllSubcategories,
    getSubcategoriesByCategory,
    getSubcategoryById,
    updateSubcategory,
    deleteSubcategory
} = require('../controllers/subcategoryController');

// Create a new subcategory
router.post('/', createSubcategory);

// Get all subcategories
router.get('/', getAllSubcategories);

// Get subcategories by category
router.get('/category/:categoryId', getSubcategoriesByCategory);

// Get a single subcategory by ID
router.get('/:id', getSubcategoryById);

// Update a subcategory
router.put('/:id', updateSubcategory);

// Delete a subcategory
router.delete('/:id', deleteSubcategory);

module.exports = router;