const express = require('express');
const router = express.Router();
const { getMLAnalytics } = require('../controller/analyticsController');
const { protect } = require('../middleware/authMiddleware');

// GET /api/analytics/ml
router.get('/ml', protect, getMLAnalytics);

module.exports = router;