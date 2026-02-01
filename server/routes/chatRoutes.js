const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const { 
  validateChatMessage, 
  validateProfileUpdate,
  handleValidationErrors 
} = require('../middleware/validation');

/**
 * @route   POST /api/chat
 * @desc    Process chat message and generate response
 * @access  Public
 */
router.post('/', validateChatMessage, handleValidationErrors, chatController.processMessage);

/**
 * @route   GET /api/chat/session
 * @desc    Get or create session
 * @access  Public
 */
router.get('/session', chatController.getSession);

/**
 * @route   PUT /api/chat/profile/:sessionId
 * @desc    Update farmer profile
 * @access  Public
 */
router.put('/profile/:sessionId', validateProfileUpdate, handleValidationErrors, chatController.updateProfile);

/**
 * @route   GET /api/chat/history/:sessionId
 * @desc    Get conversation history
 * @access  Public
 */
router.get('/history/:sessionId', chatController.getConversationHistory);

module.exports = router;
