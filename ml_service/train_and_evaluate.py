import os
import time
import json
import joblib
import pandas as pd
import numpy as np
from datetime import datetime

from sklearn.model_selection import train_test_split, StratifiedKFold, RandomizedSearchCV
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, confusion_matrix, classification_report
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_PATH = os.path.join(BASE_DIR, 'Dataset', 'Phishing_Dataset.csv')
MODEL_OUTPUT_PATH = os.path.join(BASE_DIR, 'best_url_only_phishing_model.pkl')
BACKUP_MODEL_PATH = os.path.join(BASE_DIR, 'legacy_decision_tree_model.pkl')
REPORT_PATH = os.path.join(BASE_DIR, 'model_benchmark_report.json')

EXPECTED_FEATURES = [
    "URLLength", "DomainLength", "IsDomainIP", "TLDLength", "NoOfSubDomain",
    "HasObfuscation", "NoOfObfuscatedChar", "ObfuscationRatio", "NoOfLettersInURL",
    "LetterRatioInURL", "NoOfDegitsInURL", "DegitRatioInURL", "NoOfEqualsInURL",
    "NoOfQMarkInURL", "NoOfAmpersandInURL", "NoOfOtherSpecialCharsInURL",
    "SpacialCharRatioInURL", "IsHTTPS"
]

print("=" * 75)
print("PHISHGUARD: MODEL RETRAINING & HYPERPARAMETER TUNING PIPELINE")
print("=" * 75)

# 1. Load Dataset
print(f"\n[1/6] Loading PhiUSIIL dataset: {CSV_PATH}...")
df = pd.read_csv(CSV_PATH)
print(f"Loaded {len(df):,} total samples with {len(df.columns)} columns.")

# Features & Target
X = df[EXPECTED_FEATURES].copy()
y = df['label'].astype(int).values

print(f"Target distribution: Phishing(0)={sum(y==0):,} ({sum(y==0)/len(y):.2%}), Legitimate(1)={sum(y==1):,} ({sum(y==1)/len(y):.2%})")

# 2. Stratified Train / Validation / Test Split (70% / 15% / 15%)
print("\n[2/6] Creating stratified 70% Train, 15% Validation, 15% Test split (seed=42)...")
X_train_full, X_test, y_train_full, y_test = train_test_split(
    X, y, test_size=0.15, random_state=42, stratify=y
)
X_train, X_val, y_train, y_val = train_test_split(
    X_train_full, y_train_full, test_size=(0.15 / 0.85), random_state=42, stratify=y_train_full
)

print(f"Train samples: {len(X_train):,}")
print(f"Val samples:   {len(X_val):,}")
print(f"Test samples:  {len(X_test):,}")

# 3. Model Candidate Architectures & Baseline XGBoost
print("\n[3/6] Defining candidate architectures and baseline production model...")

# Baseline XGBoost Pipeline (Prior to Hyperparameter Tuning)
baseline_xgboost_pipe = Pipeline([
    ('imputer', SimpleImputer(strategy='median')),
    ('classifier', XGBClassifier(
        n_estimators=100,
        max_depth=6,
        learning_rate=0.1,
        min_child_weight=1,
        gamma=0.0,
        subsample=1.0,
        colsample_bytree=1.0,
        reg_lambda=1.0,
        reg_alpha=0.0,
        random_state=42,
        n_jobs=-1,
        eval_metric='logloss'
    ))
])

benchmark_models = {
    "Logistic Regression": Pipeline([
        ('imputer', SimpleImputer(strategy='median')),
        ('scaler', StandardScaler()),
        ('classifier', LogisticRegression(max_iter=1000, random_state=42, C=1.0))
    ]),
    "Regularized Decision Tree": Pipeline([
        ('imputer', SimpleImputer(strategy='median')),
        ('classifier', DecisionTreeClassifier(max_depth=12, min_samples_leaf=25, random_state=42))
    ]),
    "Random Forest": Pipeline([
        ('imputer', SimpleImputer(strategy='median')),
        ('classifier', RandomForestClassifier(n_estimators=100, max_depth=16, min_samples_leaf=10, random_state=42, n_jobs=-1))
    ]),
    "Baseline XGBoost (Untuned)": baseline_xgboost_pipe
}

# 4. Train and Evaluate Baseline Candidates
print("\n[4/6] Evaluating candidate models and baseline XGBoost...")
candidate_results = []
trained_pipelines = {}

for name, pipe in benchmark_models.items():
    print(f"\n--- Training: {name} ---")
    start_time = time.time()
    pipe.fit(X_train, y_train)
    fit_duration = time.time() - start_time
    print(f"Completed in {fit_duration:.2f} seconds.")

    # Train evaluation (for overfitting check)
    train_preds = pipe.predict(X_train)
    train_acc = accuracy_score(y_train, train_preds)
    train_f1 = f1_score(y_train, train_preds, average='macro')

    # Validation evaluation
    val_preds = pipe.predict(X_val)
    val_acc = accuracy_score(y_val, val_preds)

    # Test evaluation
    test_preds = pipe.predict(X_test)
    test_probs = pipe.predict_proba(X_test)[:, 1] if hasattr(pipe, "predict_proba") else None

    test_acc = accuracy_score(y_test, test_preds)
    prec_macro = precision_score(y_test, test_preds, average='macro')
    rec_macro = recall_score(y_test, test_preds, average='macro')
    f1_macro = f1_score(y_test, test_preds, average='macro')

    prec_phish = precision_score(y_test, test_preds, pos_label=0)
    rec_phish = recall_score(y_test, test_preds, pos_label=0)
    f1_phish = f1_score(y_test, test_preds, pos_label=0)

    prec_legit = precision_score(y_test, test_preds, pos_label=1)
    rec_legit = recall_score(y_test, test_preds, pos_label=1)
    f1_legit = f1_score(y_test, test_preds, pos_label=1)

    cm = confusion_matrix(y_test, test_preds)
    tn, fp, fn, tp = cm.ravel()

    fpr_on_legit = fn / (fn + tp) if (fn + tp) > 0 else 0
    fnr_on_phish = fp / (tn + fp) if (tn + fp) > 0 else 0
    roc_auc = roc_auc_score(y_test, test_probs) if test_probs is not None else 0
    overfitting_gap = train_acc - test_acc

    print(f"Train Acc: {train_acc:.4f} | Test Acc: {test_acc:.4f} | Gap: {overfitting_gap:.4f} | F1: {f1_macro:.4f}")

    candidate_results.append({
        "Model": name,
        "Train Accuracy": round(train_acc, 4),
        "Val Accuracy": round(val_acc, 4),
        "Test Accuracy": round(test_acc, 4),
        "Overfitting Gap (Train-Test)": round(overfitting_gap, 4),
        "Precision (Macro)": round(prec_macro, 4),
        "Recall (Macro)": round(rec_macro, 4),
        "F1 (Macro)": round(f1_macro, 4),
        "F1 (Phishing)": round(f1_phish, 4),
        "F1 (Legitimate)": round(f1_legit, 4),
        "ROC-AUC": round(roc_auc, 4),
        "Legit False Alarm Rate": round(fpr_on_legit, 4),
        "Missed Phish Rate": round(fnr_on_phish, 4),
        "Confusion Matrix": cm.tolist()
    })
    trained_pipelines[name] = pipe

# Baseline XGBoost specific record
baseline_stats = [r for r in candidate_results if r["Model"] == "Baseline XGBoost (Untuned)"][0]


# 5. Hyperparameter Tuning for Production Algorithm (XGBoost)
print("\n" + "=" * 75)
print("[5/6] HYPERPARAMETER TUNING FOR XGBOOST VIA SCIKIT-LEARN PIPELINE & CROSS-VALIDATION")
print("=" * 75)
print("Algorithm Identified: XGBoost (Extreme Gradient Boosting)")
print("Objective: Reduce overfitting, regularize tree depth, penalize weights, prevent data leakage.")
print("Leakage Prevention: Preprocessing (SimpleImputer) is fitted ONLY inside each CV training fold via Pipeline.")

# Regularization Hyperparameter Search Space
param_distributions = {
    'classifier__max_depth': [3, 4, 5],
    'classifier__learning_rate': [0.05, 0.08, 0.1],
    'classifier__n_estimators': [100, 150],
    'classifier__min_child_weight': [3, 5, 8],
    'classifier__subsample': [0.75, 0.85, 0.95],
    'classifier__colsample_bytree': [0.75, 0.85],
    'classifier__gamma': [0.1, 0.3, 0.5],
    'classifier__reg_lambda': [2.0, 3.0, 5.0],
    'classifier__reg_alpha': [0.0, 0.1, 0.5]
}

tuning_pipeline = Pipeline([
    ('imputer', SimpleImputer(strategy='median')),
    ('classifier', XGBClassifier(
        random_state=42,
        n_jobs=-1,
        eval_metric='logloss'
    ))
])

cv_strategy = StratifiedKFold(n_splits=3, shuffle=True, random_state=42)

print("\nExecuting RandomizedSearchCV with 3-fold Stratified Cross-Validation (optimizing 'f1_macro')...")
search = RandomizedSearchCV(
    estimator=tuning_pipeline,
    param_distributions=param_distributions,
    n_iter=12,
    scoring='f1_macro',
    cv=cv_strategy,
    random_state=42,
    n_jobs=-1,
    return_train_score=True,
    verbose=1
)

tune_start = time.time()
search.fit(X_train, y_train)
tune_duration = time.time() - tune_start

print(f"\nHyperparameter tuning completed in {tune_duration:.2f} seconds.")
print(f"Best CV F1-Macro Score: {search.best_score_:.4f}")
print("Optimal Hyperparameters Discovered:")
for k, v in search.best_params_.items():
    clean_k = k.replace("classifier__", "")
    print(f"  - {clean_k:18}: {v}")

best_tuned_pipeline = search.best_estimator_

# Evaluate Tuned Model on Train and Test Sets
tuned_train_preds = best_tuned_pipeline.predict(X_train)
tuned_val_preds = best_tuned_pipeline.predict(X_val)
tuned_test_preds = best_tuned_pipeline.predict(X_test)
tuned_test_probs = best_tuned_pipeline.predict_proba(X_test)[:, 1]

tuned_train_acc = accuracy_score(y_train, tuned_train_preds)
tuned_val_acc = accuracy_score(y_val, tuned_val_preds)
tuned_test_acc = accuracy_score(y_test, tuned_test_preds)

tuned_prec_macro = precision_score(y_test, tuned_test_preds, average='macro')
tuned_rec_macro = recall_score(y_test, tuned_test_preds, average='macro')
tuned_f1_macro = f1_score(y_test, tuned_test_preds, average='macro')

tuned_prec_phish = precision_score(y_test, tuned_test_preds, pos_label=0)
tuned_rec_phish = recall_score(y_test, tuned_test_preds, pos_label=0)
tuned_f1_phish = f1_score(y_test, tuned_test_preds, pos_label=0)

tuned_prec_legit = precision_score(y_test, tuned_test_preds, pos_label=1)
tuned_rec_legit = recall_score(y_test, tuned_test_preds, pos_label=1)
tuned_f1_legit = f1_score(y_test, tuned_test_preds, pos_label=1)

tuned_cm = confusion_matrix(y_test, tuned_test_preds)
t_tn, t_fp, t_fn, t_tp = tuned_cm.ravel()

tuned_fpr_on_legit = t_fn / (t_fn + t_tp) if (t_fn + t_tp) > 0 else 0
tuned_fnr_on_phish = t_fp / (t_tn + t_fp) if (t_tn + t_fp) > 0 else 0
tuned_roc_auc = roc_auc_score(y_test, tuned_test_probs)
tuned_overfitting_gap = tuned_train_acc - tuned_test_acc

tuned_stats = {
    "Model": "Tuned XGBoost (Regularized)",
    "Train Accuracy": round(tuned_train_acc, 4),
    "Val Accuracy": round(tuned_val_acc, 4),
    "Test Accuracy": round(tuned_test_acc, 4),
    "Overfitting Gap (Train-Test)": round(tuned_overfitting_gap, 4),
    "Precision (Macro)": round(tuned_prec_macro, 4),
    "Recall (Macro)": round(tuned_rec_macro, 4),
    "F1 (Macro)": round(tuned_f1_macro, 4),
    "F1 (Phishing)": round(tuned_f1_phish, 4),
    "F1 (Legitimate)": round(tuned_f1_legit, 4),
    "ROC-AUC": round(tuned_roc_auc, 4),
    "Legit False Alarm Rate": round(tuned_fpr_on_legit, 4),
    "Missed Phish Rate": round(tuned_fnr_on_phish, 4),
    "Confusion Matrix": tuned_cm.tolist(),
    "Best Parameters": {k.replace("classifier__", ""): v for k, v in search.best_params_.items()}
}

candidate_results.append(tuned_stats)
trained_pipelines["Tuned XGBoost"] = best_tuned_pipeline

# Side-by-Side Comparison Table
print("\n" + "=" * 75)
print("SIDE-BY-SIDE MODEL COMPARISON: BASELINE VS TUNED XGBOOST")
print("=" * 75)
comparison_df = pd.DataFrame([
    {
        "Metric": "Algorithm",
        "Original Model (Baseline)": "XGBoost (max_depth=6, unregularized)",
        "Tuned Model (Hyperparameter Optimized)": f"XGBoost (max_depth={search.best_params_['classifier__max_depth']}, min_child={search.best_params_['classifier__min_child_weight']})"
    },
    {
        "Metric": "Training Accuracy",
        "Original Model (Baseline)": f"{baseline_stats['Train Accuracy']:.2%}",
        "Tuned Model (Hyperparameter Optimized)": f"{tuned_stats['Train Accuracy']:.2%}"
    },
    {
        "Metric": "Testing Accuracy",
        "Original Model (Baseline)": f"{baseline_stats['Test Accuracy']:.2%}",
        "Tuned Model (Hyperparameter Optimized)": f"{tuned_stats['Test Accuracy']:.2%}"
    },
    {
        "Metric": "Generalization Gap (Overfitting)",
        "Original Model (Baseline)": f"{baseline_stats['Overfitting Gap (Train-Test)']:.4f}",
        "Tuned Model (Hyperparameter Optimized)": f"{tuned_stats['Overfitting Gap (Train-Test)']:.4f}"
    },
    {
        "Metric": "Test F1-Score (Macro)",
        "Original Model (Baseline)": f"{baseline_stats['F1 (Macro)']:.4f}",
        "Tuned Model (Hyperparameter Optimized)": f"{tuned_stats['F1 (Macro)']:.4f}"
    },
    {
        "Metric": "Precision (Macro)",
        "Original Model (Baseline)": f"{baseline_stats['Precision (Macro)']:.4f}",
        "Tuned Model (Hyperparameter Optimized)": f"{tuned_stats['Precision (Macro)']:.4f}"
    },
    {
        "Metric": "Recall (Macro)",
        "Original Model (Baseline)": f"{baseline_stats['Recall (Macro)']:.4f}",
        "Tuned Model (Hyperparameter Optimized)": f"{tuned_stats['Recall (Macro)']:.4f}"
    },
    {
        "Metric": "Legitimate False Alarm Rate",
        "Original Model (Baseline)": f"{baseline_stats['Legit False Alarm Rate']:.2%}",
        "Tuned Model (Hyperparameter Optimized)": f"{tuned_stats['Legit False Alarm Rate']:.2%}"
    },
    {
        "Metric": "ROC-AUC Score",
        "Original Model (Baseline)": f"{baseline_stats['ROC-AUC']:.4f}",
        "Tuned Model (Hyperparameter Optimized)": f"{tuned_stats['ROC-AUC']:.4f}"
    }
])
print(comparison_df.to_string(index=False))

print("\n--- Confusion Matrix Comparison ---")
print("Baseline XGBoost Confusion Matrix (Test Set):")
print(np.array(baseline_stats["Confusion Matrix"]))
print("Tuned XGBoost Confusion Matrix (Test Set):")
print(np.array(tuned_stats["Confusion Matrix"]))


# 6. Live Test on Critical Real-World URLs
print("\n" + "=" * 75)
print("[6/6] VERIFYING REAL-WORLD CRITICAL URL PREDICTIONS")
print("=" * 75)
from app import extract_url_features

test_cases = [
    ("https://www.amazon.in", "Legitimate"),
    ("https://www.google.com", "Legitimate"),
    ("https://www.github.com", "Legitimate"),
    ("https://www.uni-mainz.de", "Legitimate"),
    ("http://att-103731-107123.weeblysite.com/", "Phishing"),
    ("http://forcedie17.temp.swtest.ru/login/", "Phishing"),
]

url_predictions = {}
for url, expected in test_cases:
    feats = extract_url_features(url)
    df_feat = pd.DataFrame([feats])[EXPECTED_FEATURES]
    url_predictions[url] = {"expected": expected}
    for name in ["Baseline XGBoost (Untuned)", "Tuned XGBoost"]:
        pipe = trained_pipelines[name]
        p = pipe.predict(df_feat)[0]
        prob = pipe.predict_proba(df_feat)[0]
        label = "Phishing" if p == 0 else "Legitimate"
        conf = float(prob[p])
        url_predictions[url][name] = f"{label} ({conf:.1%})"
        print(f"[{name:28}] {url[:40]:40} -> {label:10} ({conf:.1%}) [Expected: {expected}]")

# Save the Best Tuned Model
print("\n>>> Deploying Best Tuned Model into Production Bundle <<<")
tuning_comparison = {
    "algorithm": "XGBoost",
    "search_method": "RandomizedSearchCV with StratifiedKFold (cv=3)",
    "metric_optimized": "F1-Macro",
    "tuning_time_seconds": round(tune_duration, 2),
    "best_parameters": {k.replace("classifier__", ""): v for k, v in search.best_params_.items()},
    "baseline": baseline_stats,
    "tuned": tuned_stats,
    "comparison_table": comparison_df.to_dict(orient="records")
}

new_bundle = {
    "model": best_tuned_pipeline,
    "features": EXPECTED_FEATURES,
    "target_labels": {0: "Phishing", 1: "Legitimate"},
    "model_name": "Tuned XGBoost",
    "metrics": candidate_results,
    "tuning_comparison": tuning_comparison,
    "url_test_cases": url_predictions,
    "trained_at": datetime.now().isoformat()
}

joblib.dump(new_bundle, MODEL_OUTPUT_PATH)
print(f"Successfully saved tuned model bundle to: {MODEL_OUTPUT_PATH}")

# Save Benchmark & Tuning Report JSON
with open(REPORT_PATH, 'w') as f:
    json.dump({
        "metrics": candidate_results,
        "tuning_comparison": tuning_comparison,
        "test_cases": url_predictions,
        "selected_model": "Tuned XGBoost"
    }, f, indent=2)
print(f"Saved comprehensive tuning report to: {REPORT_PATH}")
print("\n" + "=" * 75)
print("HYPERPARAMETER TUNING PIPELINE EXECUTION COMPLETED")
print("=" * 75)
