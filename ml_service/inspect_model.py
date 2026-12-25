r"""
inspect_model.py
----------------
Utility script to load, inspect, and verify the saved machine learning model files
(both the active Tuned XGBoost model and the legacy Decision Tree model).

Run with:
    cd ml_service
    .\.venv\Scripts\python.exe inspect_model.py
"""

import os
import joblib
import pandas as pd

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
XGB_MODEL_PATH = os.path.join(BASE_DIR, "best_url_only_phishing_model.pkl")
DT_MODEL_PATH = os.path.join(BASE_DIR, "legacy_decision_tree_model.pkl")


def inspect_xgb_model():
    print("=" * 70)
    print("  INSPECTING SAVED XGBOOST MODEL BUNDLE (.pkl)")
    print("=" * 70)
    print(f"File Path: {XGB_MODEL_PATH}")
    print(f"File Size: {os.path.getsize(XGB_MODEL_PATH):,} bytes\n")

    if not os.path.exists(XGB_MODEL_PATH):
        print(f"[!] Error: Model file not found at {XGB_MODEL_PATH}")
        return

    # 1. Load pickle bundle
    bundle = joblib.load(XGB_MODEL_PATH)
    print(f"[+] Successfully loaded pickle bundle using joblib!")
    print(f"[+] Bundle dictionary keys: {list(bundle.keys())}\n")

    # 2. Inspect Model Object
    model = bundle.get("model")
    print(f"--- 1. Model Details ---")
    print(f"Model Name:        {bundle.get('model_name', 'XGBoost')}")
    print(f"Object Type:       {type(model)}")
    if hasattr(model, "named_steps"):
        print(f"Pipeline Steps:    {list(model.named_steps.keys())}")
        xgb_step = model.named_steps.get("classifier")
        if xgb_step:
            print(f"Total Estimators:  {xgb_step.n_estimators} Decision Trees")
            print(f"Max Tree Depth:    {xgb_step.max_depth}")
            print(f"Learning Rate:     {xgb_step.learning_rate}")
    print()

    # 3. Target Labels
    print(f"--- 2. Target Class Mapping ---")
    target_labels = bundle.get("target_labels", {})
    for k, v in target_labels.items():
        print(f"  Class {k} -> {v}")
    print()

    # 4. Features
    features = bundle.get("features", [])
    print(f"--- 3. Extracted Features ({len(features)} total) ---")
    for idx, feat in enumerate(features, 1):
        print(f"  {idx:2d}. {feat}")
    print()

    # 5. Best Tuned Hyperparameters
    tuning = bundle.get("tuning_comparison")
    if tuning and "best_parameters" in tuning:
        print(f"--- 4. Best Tuned Hyperparameters ---")
        for param, val in tuning["best_parameters"].items():
            print(f"  - {param:20s}: {val}")
        print()

    # 6. Sample Live Inference Demo
    print(f"--- 5. Sample Live Prediction Test ---")
    sample_features = {f: 0 for f in features}
    # Provide realistic sample values for 'https://google.com'
    sample_features.update({
        "URLLength": 18,
        "DomainLength": 10,
        "IsDomainIP": 0,
        "TLDLength": 3,
        "NoOfSubDomain": 0,
        "IsHTTPS": 1,
        "NoOfLettersInURL": 8,
        "LetterRatioInURL": 0.4444,
    })

    sample_df = pd.DataFrame([sample_features])[features]
    pred_idx = int(model.predict(sample_df)[0])
    probs = model.predict_proba(sample_df)[0]
    pred_label = target_labels.get(pred_idx, str(pred_idx))

    print(f"  Test Feature Vector: Shape {sample_df.shape}")
    print(f"  Predicted Label:     {pred_label}")
    print(f"  Phishing Prob:       {probs[0]:.2%}")
    print(f"  Legitimate Prob:     {probs[1]:.2%}\n")


def inspect_legacy_dt_model():
    print("=" * 70)
    print("  INSPECTING ORIGINAL COLAB DECISION TREE MODEL (.pkl)")
    print("=" * 70)
    print(f"File Path: {DT_MODEL_PATH}")

    if not os.path.exists(DT_MODEL_PATH):
        print(f"[!] Legacy file not found.\n")
        return

    print(f"File Size: {os.path.getsize(DT_MODEL_PATH):,} bytes\n")
    bundle = joblib.load(DT_MODEL_PATH)
    model = bundle.get("model")

    print(f"[+] Loaded successfully!")
    print(f"Object Type:    {type(model)}")
    if hasattr(model, "named_steps"):
        print(f"Pipeline Steps: {list(model.named_steps.keys())}")
        dt_step = model.named_steps.get("decisiontreeclassifier")
        if dt_step:
            print(f"Classifier:     {dt_step}")
    print(f"Target Labels:  {bundle.get('target_labels')}\n")


if __name__ == "__main__":
    inspect_xgb_model()
    inspect_legacy_dt_model()
