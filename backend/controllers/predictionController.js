const Prediction = require('../models/Prediction');
const { predictWebsite, getBenchmarkMetrics } = require('../services/mlService');
const { validateAndNormalizeUrl } = require('../utils/urlValidator');

/**
 * @desc    Analyze a website URL for phishing using Python ML Service
 * @route   POST /api/predictions/check
 * @access  Private
 */
const checkWebsite = async (req, res, next) => {
  try {
    const { url } = req.body;

    // 1. Validate URL format
    const validation = validateAndNormalizeUrl(url);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.error,
      });
    }

    const normalizedUrl = validation.normalizedUrl;

    // 2. Call the ML service integration layer
    // (Sends HTTP POST request to external Python ML API)
    const mlResult = await predictWebsite(normalizedUrl);

    // 3. Save the prediction record to MongoDB associated with the logged-in user
    const savedPrediction = await Prediction.create({
      user: req.user._id,
      url: normalizedUrl,
      prediction: mlResult.prediction,
      confidence: mlResult.confidence,
      riskLevel: mlResult.riskLevel,
      modelDetails: {
        serviceUrl: process.env.ML_API_URL || 'http://localhost:5000/predict',
        analyzedAt: new Date(),
      },
    });

    res.status(201).json({
      success: true,
      message: 'Website analysis completed successfully',
      data: savedPrediction,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's scan history with search and filter capabilities
 * @route   GET /api/predictions/history
 * @access  Private
 */
const getHistory = async (req, res, next) => {
  try {
    const { search, prediction, sort } = req.query;

    const query = { user: req.user._id };

    // Search by URL substring
    if (search && search.trim() !== '') {
      query.url = { $regex: search.trim(), $options: 'i' };
    }

    // Filter by prediction (Phishing or Legitimate)
    if (prediction && ['Phishing', 'Legitimate'].includes(prediction)) {
      query.prediction = prediction;
    }

    // Sort order: default is newest first
    let sortOptions = { createdAt: -1 };
    if (sort === 'oldest') {
      sortOptions = { createdAt: 1 };
    } else if (sort === 'confidence_high') {
      sortOptions = { confidence: -1 };
    } else if (sort === 'confidence_low') {
      sortOptions = { confidence: 1 };
    }

    const history = await Prediction.find(query).sort(sortOptions);

    res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single prediction scan details by ID
 * @route   GET /api/predictions/:id
 * @access  Private
 */
const getPredictionById = async (req, res, next) => {
  try {
    const prediction = await Prediction.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!prediction) {
      return res.status(404).json({
        success: false,
        message: 'Scan record not found or unauthorized',
      });
    }

    res.status(200).json({
      success: true,
      data: prediction,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a prediction scan record from history
 * @route   DELETE /api/predictions/:id
 * @access  Private
 */
const deletePrediction = async (req, res, next) => {
  try {
    const deleted = await Prediction.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Scan record not found or unauthorized to delete',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Scan record deleted successfully',
      id: req.params.id,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get aggregate scan statistics for dashboard
 * @route   GET /api/predictions/stats
 * @access  Private
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const totalScans = await Prediction.countDocuments({ user: req.user._id });
    const phishingScans = await Prediction.countDocuments({
      user: req.user._id,
      prediction: 'Phishing',
    });
    const legitimateScans = await Prediction.countDocuments({
      user: req.user._id,
      prediction: 'Legitimate',
    });

    const phishingRate = totalScans > 0 ? Math.round((phishingScans / totalScans) * 100) : 0;

    const recentScans = await Prediction.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5);

    const benchmark = await getBenchmarkMetrics();

    res.status(200).json({
      success: true,
      data: {
        totalScans,
        phishingScans,
        legitimateScans,
        phishingRate,
        recentScans,
        benchmark,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get model benchmark and hyperparameter comparison data
 * @route   GET /api/predictions/benchmark
 * @access  Public
 */
const getBenchmark = async (req, res, next) => {
  try {
    const benchmark = await getBenchmarkMetrics();
    if (!benchmark) {
      return res.status(503).json({
        success: false,
        message: 'Benchmark telemetry currently unavailable from ML microservice',
      });
    }
    res.status(200).json({
      success: true,
      data: benchmark,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  checkWebsite,
  getHistory,
  getPredictionById,
  deletePrediction,
  getDashboardStats,
  getBenchmark,
};
