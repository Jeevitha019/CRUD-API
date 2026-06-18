const mongoose = require('mongoose');

// Define the schema for a Product document.
// This enforces structure and basic validation at the database layer,
// acting as a second line of defense behind express-validator (which
// validates incoming request data before it ever reaches Mongoose).
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true, // removes leading/trailing whitespace
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0.01, 'Price must be greater than 0'],
    },
    inStock: {
      type: Boolean,
      default: true, // products are assumed in stock unless stated otherwise
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields,
    // which are useful for auditing and sorting.
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);
