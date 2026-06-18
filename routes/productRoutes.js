const express = require('express');
const router = express.Router();

const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

const {
  productValidationRules,
  validateObjectId,
  handleValidationErrors,
} = require('../middleware/validateProduct');

// POST /products → Create a new product
// Validates name and price before reaching the controller.
router.post(
  '/',
  productValidationRules(false),
  handleValidationErrors,
  createProduct
);

// GET /products → Get all products
router.get('/', getAllProducts);

// GET /products/:id → Get a single product by ID
router.get(
  '/:id',
  validateObjectId,
  handleValidationErrors,
  getProductById
);

// PUT /products/:id → Update a product
// Validates the ID format and, for any fields present in the body,
// applies the same rules as creation (isUpdate=true allows partial bodies).
router.put(
  '/:id',
  validateObjectId,
  productValidationRules(true),
  handleValidationErrors,
  updateProduct
);

// DELETE /products/:id → Delete a product
router.delete(
  '/:id',
  validateObjectId,
  handleValidationErrors,
  deleteProduct
);

module.exports = router;
