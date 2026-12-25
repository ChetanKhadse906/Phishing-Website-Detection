const axios = require('axios');

/**
 * Machine Learning Service Integration Layer
 * 
 * NOTE FOR ML INTEGRATION:
 * The actual Machine Learning model is developed separately using Python (e.g., Flask or FastAPI).
 * This service acts as the clean integration bridge between the Express backend and the external
 * Python ML API.
 * 
 * Pipeline:
 * [React Frontend] -> [Express Controller] -> [mlService.js] --(HTTP POST)--> [Python ML API:5000]
 * 
 * Request payload sent to Python ML API:
 * { "url": "https://example.com" }
 * 
 * Expected response payload from Python ML API:
 * { "prediction": "Phishing" | "Legitimate", "probability": 0.94 }
 * 
 * (Alternative key "confidence" is also supported for flexibility)
 */

/**
 * Calculate risk level based on the ML prediction and confidence score
 * @param {'Phishing' | 'Legitimate'} prediction 
 * @param {number} confidence 
 * @returns {'HIGH' | 'MEDIUM' | 'LOW'}
 */
const determineRiskLevel = (prediction, confidence) => {
  const normPred = String(prediction).trim().toLowerCase();
  
  if (normPred === 'phishing') {
    if (confidence >= 0.75) return 'HIGH';
    if (confidence >= 0.50) return 'MEDIUM';
    return 'LOW';
  } else {
    // For Legitimate websites:
    // High legitimate confidence means LOW phishing risk.
    if (confidence >= 0.80) return 'LOW';
    if (confidence >= 0.60) return 'MEDIUM';
    return 'HIGH';
  }
};

/**
 * Calls the external Python Machine Learning API to classify a website URL.
 * 
 * @param {string} url - The normalized website URL to inspect
 * @returns {Promise<{ prediction: 'Phishing' | 'Legitimate', confidence: number, riskLevel: 'HIGH' | 'MEDIUM' | 'LOW', rawResponse: any }>}
 */
const predictWebsite = async (url) => {
  const mlApiUrl = process.env.ML_API_URL || 'http://localhost:5000/predict';

  try {
    // Send HTTP POST request to the external Python ML service
    const response = await axios.post(
      mlApiUrl,
      { url },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 10000, // 10 seconds timeout for ML model inference
      }
    );

    const data = response.data;

    // Validate that the Python ML API returned the expected schema
    if (!data || typeof data !== 'object') {
      const error = new Error('Invalid response structure received from Python ML Service');
      error.statusCode = 502;
      throw error;
    }

    // Support both "probability" and "confidence" fields from Python ML output
    const rawProbability = data.probability !== undefined ? data.probability : data.confidence;
    const rawPrediction = data.prediction;

    if (!rawPrediction) {
      const error = new Error('ML API response is missing the required "prediction" field ("Phishing" or "Legitimate")');
      error.statusCode = 502;
      throw error;
    }

    // Normalize prediction value
    const normalizedPrediction =
      String(rawPrediction).toLowerCase().includes('phish') ? 'Phishing' : 'Legitimate';

    // Parse and clamp confidence between 0 and 1
    let confidence = parseFloat(rawProbability);
    if (isNaN(confidence)) {
      confidence = 0.50;
    }
    // If Python returned 94 instead of 0.94, normalize it
    if (confidence > 1 && confidence <= 100) {
      confidence = confidence / 100;
    }
    confidence = Math.max(0, Math.min(1, Number(confidence.toFixed(4))));

    const riskLevel = determineRiskLevel(normalizedPrediction, confidence);

    return {
      prediction: normalizedPrediction,
      confidence,
      riskLevel,
      rawResponse: data,
    };
  } catch (error) {
    // Handle network / connection errors when Python ML service is offline
    if (error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND' || error.code === 'ETIMEDOUT') {
      const customErr = new Error(
        `Python ML Service is currently unavailable at "${mlApiUrl}". ` +
        `Please ensure your Python ML service (Flask/FastAPI) is running on port 5000.`
      );
      customErr.statusCode = 503;
      customErr.serviceUrl = mlApiUrl;
      throw customErr;
    }

    // Forward HTTP error codes if received from the ML service
    if (error.response) {
      const customErr = new Error(
        error.response.data?.message ||
        `Python ML Service returned status code ${error.response.status}`
      );
      customErr.statusCode = error.response.status >= 500 ? 503 : 502;
      throw customErr;
    }

    // Re-throw if already formatted
    throw error;
  }
};

/**
 * Fetches hyperparameter benchmark and tuning comparison metrics from the Python ML service.
 * @returns {Promise<any | null>}
 */
const getBenchmarkMetrics = async () => {
  const mlBenchmarkUrl = (process.env.ML_API_URL || 'http://localhost:5000/predict').replace('/predict', '/benchmark');
  try {
    const response = await axios.get(mlBenchmarkUrl, { timeout: 4000 });
    return response.data;
  } catch (error) {
    console.warn('[mlService] Notice: Could not fetch benchmark telemetry from ML service:', error.message);
    return null;
  }
};

module.exports = {
  predictWebsite,
  determineRiskLevel,
  getBenchmarkMetrics,
};
