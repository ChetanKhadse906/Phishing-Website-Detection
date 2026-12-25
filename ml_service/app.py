import os
import json
import re
import ipaddress
from urllib.parse import urlparse
import joblib
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load the trained model and expected feature names
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "best_url_only_phishing_model.pkl")

bundle = joblib.load(MODEL_PATH)
model = bundle["model"]
EXPECTED_FEATURES = bundle["features"]
TARGET_LABELS = bundle.get("target_labels", {0: "Phishing", 1: "Legitimate"})


def extract_url_features(raw_url: str) -> dict:
    """
    Extracts the exact 18 numerical features expected by the trained
    Decision Tree classifier from the PhiUSIIL phishing dataset.
    """
    url = raw_url.strip()

    # Determine scheme and parse URL
    if "://" not in url:
        parsed = urlparse("http://" + url)
        is_https = 0
    else:
        parsed = urlparse(url)
        is_https = 1 if parsed.scheme.lower() == "https" else 0

    hostname = parsed.hostname or url.split("/")[0].split("?")[0].split("#")[0]

    # 1. URLLength
    url_length = len(url)
    if url_length == 0:
        url_length = 1

    # 2. DomainLength
    domain_length = len(hostname)

    # 3. IsDomainIP
    is_domain_ip = 0
    try:
        ipaddress.ip_address(hostname)
        is_domain_ip = 1
    except ValueError:
        is_domain_ip = 0

    # Domain parts & TLD
    parts = hostname.split(".")
    tld = parts[-1] if len(parts) > 1 else ""
    tld_length = len(tld)

    # 5. NoOfSubDomain
    if is_domain_ip:
        no_of_subdomain = 0
    elif len(parts) > 2:
        no_of_subdomain = len(parts) - 2
    else:
        no_of_subdomain = 0

    # 6. Obfuscation features
    obf_matches = re.findall(r"%[0-9a-fA-F]{2}", url)
    no_of_obfuscated_char = len(obf_matches)
    has_obfuscation = 1 if no_of_obfuscated_char > 0 else 0
    obfuscation_ratio = round(no_of_obfuscated_char / url_length, 4)

    # 9. Letter counts & ratio
    # Excludes scheme (http/https) and leading 'www.' from letter count
    all_letters = sum(1 for c in url if c.isalpha())
    scheme_letters = len(parsed.scheme) if parsed.scheme else 0
    www_letters = 3 if hostname.startswith("www.") else 0
    no_of_letters = max(0, all_letters - scheme_letters - www_letters)
    if "/" not in url.replace("://", "") and no_of_letters > 0:
        no_of_letters = max(0, no_of_letters - 1)
    letter_ratio = round(no_of_letters / url_length, 4)

    # 11. Digit counts & ratio
    no_of_digits = sum(1 for c in url if c.isdigit())
    digit_ratio = round(no_of_digits / url_length, 4)

    # Specific special characters
    no_of_equals = url.count("=")
    no_of_qmark = url.count("?")
    no_of_ampersand = url.count("&")

    # 16. Other Special Characters (excluding scheme '://' and 1 base domain dot)
    dots = url.count(".")
    extra_dots = max(0, dots - 1)
    slashes = url.count("/")
    extra_slashes = max(0, slashes - 2)
    hyphens = url.count("-")
    underscores = url.count("_")
    at_signs = url.count("@")
    percent_signs = url.count("%")
    other_specials_list = [
        c
        for c in url
        if not c.isalnum()
        and c not in ("=", "?", "&", ":", "/", ".", "-", "_", "@", "%")
    ]
    no_of_other_specials = (
        extra_dots
        + extra_slashes
        + hyphens
        + underscores
        + at_signs
        + percent_signs
        + len(other_specials_list)
    )

    # 17. Special Character Ratio
    total_specials = (
        no_of_equals + no_of_qmark + no_of_ampersand + no_of_other_specials
    )
    special_char_ratio = round(total_specials / url_length, 4)

    return {
        "URLLength": url_length,
        "DomainLength": domain_length,
        "IsDomainIP": is_domain_ip,
        "TLDLength": tld_length,
        "NoOfSubDomain": no_of_subdomain,
        "HasObfuscation": has_obfuscation,
        "NoOfObfuscatedChar": no_of_obfuscated_char,
        "ObfuscationRatio": obfuscation_ratio,
        "NoOfLettersInURL": no_of_letters,
        "LetterRatioInURL": letter_ratio,
        "NoOfDegitsInURL": no_of_digits,
        "DegitRatioInURL": digit_ratio,
        "NoOfEqualsInURL": no_of_equals,
        "NoOfQMarkInURL": no_of_qmark,
        "NoOfAmpersandInURL": no_of_ampersand,
        "NoOfOtherSpecialCharsInURL": no_of_other_specials,
        "SpacialCharRatioInURL": special_char_ratio,
        "IsHTTPS": is_https,
    }


@app.get("/")
@app.get("/health")
def home():
    return jsonify({
        "message": "PhishGuard ML Service is operational",
        "model_loaded": True,
        "model_name": bundle.get("model_name", "Tuned XGBoost"),
        "expected_features": len(EXPECTED_FEATURES),
        "prediction_ready": True,
        "features": EXPECTED_FEATURES,
    })


@app.get("/benchmark")
def get_benchmark():
    report_path = os.path.join(BASE_DIR, "model_benchmark_report.json")
    if os.path.exists(report_path):
        try:
            with open(report_path, "r") as f:
                data = json.load(f)
            return jsonify(data)
        except Exception as e:
            return jsonify({"error": f"Failed to read benchmark report: {str(e)}"}), 500
    elif "tuning_comparison" in bundle:
        return jsonify({
            "metrics": bundle.get("metrics"),
            "tuning_comparison": bundle.get("tuning_comparison"),
            "selected_model": bundle.get("model_name", "Tuned XGBoost")
        })
    return jsonify({"error": "Benchmark report not found."}), 404


@app.post("/predict")
def predict():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be a JSON object."}), 400

    url = data.get("url")
    if not isinstance(url, str) or not url.strip():
        return jsonify({"error": "Please provide a valid 'url' string."}), 400

    url = url.strip()
    candidate = url if "://" in url else "https://" + url
    parsed = urlparse(candidate)

    if (
        parsed.scheme not in ("http", "https")
        or not parsed.hostname
        or any(char.isspace() for char in url)
    ):
        return jsonify({"error": "Enter a valid HTTP or HTTPS URL."}), 400

    try:
        features = extract_url_features(url)
        features_df = pd.DataFrame([features])[EXPECTED_FEATURES]

        pred_idx = int(model.predict(features_df)[0])
        pred_label = TARGET_LABELS.get(pred_idx, "Phishing" if pred_idx == 0 else "Legitimate")

        # Get class probabilities
        probs = model.predict_proba(features_df)[0]
        # Target classes: index 0 = Phishing, index 1 = Legitimate
        phishing_prob = float(probs[0])
        legitimate_prob = float(probs[1]) if len(probs) > 1 else (1.0 - phishing_prob)
        confidence = float(probs[pred_idx])

        return jsonify({
            "url": url,
            "prediction": pred_label,
            "confidence": round(confidence, 4),
            "probability": round(confidence, 4),
            "phishing_probability": round(phishing_prob, 4),
            "legitimate_probability": round(legitimate_prob, 4),
            "features": features,
            "model_type": bundle.get("model_name", "XGBoost"),
        }), 200

    except Exception as exc:
        return jsonify({
            "error": "Error executing ML inference pipeline",
            "details": str(exc),
        }), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
