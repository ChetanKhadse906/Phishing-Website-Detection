const express = require('express');
const router = express.Router();
const {
  checkWebsite,
  getHistory,
  getPredictionById,
  deletePrediction,
  getDashboardStats,
  getBenchmark,
} = require('../controllers/predictionController');
const { protect } = require('../middleware/authMiddleware');

// Public route for academic architecture & model benchmark report
router.get('/benchmark', getBenchmark);

// All subsequent prediction routes are protected with JWT
router.use(protect);

router.post('/check', checkWebsite);
router.get('/history', getHistory);
router.get('/stats', getDashboardStats);
router.get('/:id', getPredictionById);
router.delete('/:id', deletePrediction);

module.exports = router;
