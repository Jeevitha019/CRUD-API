const { body, param, validationResult } = require('express-validator');

// Validation rules applied when creating or updating a product.
// - name: must be a non-empty string
// - price: must be a number strictly greater than 0
// `optional()` is used for PUT so partial updates are allowed; when a field
// IS provided, it must still satisfy the same rules.
const productValidationRules = (isUpdate = false) => {
  const rules = [
    body('name')
      .if((value, { req }) => !isUpdate || req.body.name !== undefined)
      .trim()
      .notEmpty()
      .withMessage('Name must not be empty')
      .isString()
      .withMessage('Name must be a string'),

    body('price')
      .if((value, { req }) => !isUpdate || req.body.price !== undefined)
      .notEmpty()
      .withMessage('Price is required')
      .isFloat({ gt: 0 })
      .withMessage('Price must be a number greater than 0'),

    body('inStock')
      .optional()
      .isBoolean()
      .withMessage('inStock must be a boolean (true or false)'),
  ];

  return rules;
};

// Validates the :id route parameter to ensure it's a well-formed MongoDB ObjectId.
// This lets us return a clean 400 instead of letting a malformed ID throw
// an uncaught CastError inside the controller.
const validateObjectId = [
  param('id').isMongoId().withMessage('Invalid product ID format'),
];

// Middleware that checks the results collected by the rules above.
// If any validation failed, respond with 400 and a list of error messages.
// If everything passed, call next() to proceed to the controller.
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  next();
};

module.exports = {
  productValidationRules,
  validateObjectId,
  handleValidationErrors,
};
