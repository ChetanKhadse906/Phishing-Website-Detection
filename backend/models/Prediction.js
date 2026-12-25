const mongoose = require('mongoose');

/**
 * Prediction Schema for storing website phishing scan records
 * Associated with the authenticated User via ObjectId
 */
const predictionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Scan must belong to an authenticated user'],
      index: true,
    },
    url: {
      type: String,
      required: [true, 'Website URL is required'],
      trim: true,
    },
    prediction: {
      type: String,
      required: [true, 'Prediction result is required'],
      enum: {
        values: ['Phishing', 'Legitimate'],
        message: 'Prediction must be either Phishing or Legitimate',
      },
    },
    confidence: {
      type: Number,
      required: [true, 'Confidence score is required'],
      min: 0,
      max: 1, // e.g. 0.94 for 94%
    },
    riskLevel: {
      type: String,
      required: [true, 'Risk level is required'],
      enum: {
        values: ['HIGH', 'MEDIUM', 'LOW'],
        message: 'Risk level must be HIGH, MEDIUM, or LOW',
      },
    },
    modelDetails: {
      serviceUrl: {
        type: String,
        default: 'External Python ML Service',
      },
      analyzedAt: {
        type: Date,
        default: Date.now,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Virtual field to format confidence as percentage string if needed
predictionSchema.virtual('confidencePercentage').get(function () {
  return Math.round(this.confidence * 100);
});

const Prediction = mongoose.model('Prediction', predictionSchema);

module.exports = Prediction;
