const express = require('express');
const router = express.Router();
const marketController = require('../controllers/marketController');

/**
 * @route   GET /api/market
 * @desc    Get market prices for a commodity
 * @access  Public
 */
router.get('/', marketController.getMarketPrice);

/**
 * @route   GET /api/market/commodities
 * @desc    Get list of available commodities
 * @access  Public
 */
router.get('/commodities', marketController.getCommodities);

module.exports = router;
