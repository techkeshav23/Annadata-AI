const { body, query, validationResult } = require('express-validator');

// Sanitize and validate chat message
const validateChatMessage = [
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ max: 1000 }).withMessage('Message too long (max 1000 chars)')
    .escape(), // Prevent XSS
  body('language')
    .optional()
    .isIn(['hindi', 'english', 'punjabi', 'marathi', 'gujarati', 'tamil', 'telugu', 'kannada', 'bengali'])
    .withMessage('Invalid language'),
  body('sessionId')
    .optional()
    .isUUID().withMessage('Invalid session ID')
];

// Validate weather request
const validateWeatherRequest = [
  query('city')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('City name too long')
    .escape(),
  query('state')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('State name too long')
    .escape()
];

// Validate market request
const validateMarketRequest = [
  query('commodity')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Commodity name too long')
    .escape(),
  query('state')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .escape(),
  query('district')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .escape()
];

// Validate profile update
const validateProfileUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Name too long')
    .escape(),
  body('location.state')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .escape(),
  body('location.district')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .escape(),
  body('location.village')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .escape(),
  body('language')
    .optional()
    .isIn(['hindi', 'english', 'punjabi', 'marathi', 'gujarati', 'tamil', 'telugu', 'kannada', 'bengali'])
];

// Error handler for validation
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Invalid input',
      errors: errors.array()
    });
  }
  next();
};

module.exports = {
  validateChatMessage,
  validateWeatherRequest,
  validateMarketRequest,
  validateProfileUpdate,
  handleValidationErrors
};
