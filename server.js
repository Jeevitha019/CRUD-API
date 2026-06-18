// Load environment variables from .env into process.env as the very first step,
// so every other module can rely on them being available.
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');

const app = express();

// Built-in middleware to parse incoming JSON request bodies into req.body.
app.use(express.json());

// Mount all /products routes from the dedicated router.
app.use('/products', productRoutes);

// Simple root route — useful for a quick "is the server alive" check.
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Product CRUD API is running',
  });
});

// Catch-all handler for routes that don't exist (e.g. /foo).
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Centralized error-handling middleware — catches any error that wasn't
// already handled inside a controller (e.g. thrown synchronously by
// middleware). Express recognizes this as an error handler because it
// takes four arguments.
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Connect to MongoDB first, and only start listening for HTTP requests
// once the connection succeeds. This avoids accepting requests that would
// immediately fail because the database isn't ready yet.
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected successfully');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    process.exit(1); // exit since the app can't function without a DB
  });
