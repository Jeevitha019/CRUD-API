const Product = require('../models/Product');

// @desc    Create a new product
// @route   POST /products
// @access  Public
const createProduct = async (req, res) => {
  try {
    const { name, price, inStock } = req.body;

    const product = await Product.create({
      name,
      price,
      // Only set inStock if explicitly provided; otherwise the schema
      // default (true) kicks in.
      ...(inStock !== undefined && { inStock }),
    });

    return res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error) {
    // Mongoose validation errors (e.g. schema-level constraints) land here.
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Server error while creating product',
    });
  }
};

// @desc    Get all products
// @route   GET /products
// @access  Public
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching products',
    });
  }
};

// @desc    Get a single product by ID
// @route   GET /products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching product',
    });
  }
};

// @desc    Update a product by ID
// @route   PUT /products/:id
// @access  Public
const updateProduct = async (req, res) => {
  try {
    const { name, price, inStock } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      // Only include fields that were actually sent in the request body,
      // so a partial update doesn't accidentally wipe other fields.
      {
        ...(name !== undefined && { name }),
        ...(price !== undefined && { price }),
        ...(inStock !== undefined && { inStock }),
      },
      {
        new: true, // return the updated document rather than the original
        runValidators: true, // re-run schema validation on update
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Server error while updating product',
    });
  }
};

// @desc    Delete a product by ID
// @route   DELETE /products/:id
// @access  Public
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while deleting product',
    });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
