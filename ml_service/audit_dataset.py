import os
import pandas as pd
import numpy as np

CSV_PATH = os.path.join(os.path.dirname(__file__), 'Dataset', 'Phishing_Dataset.csv')

print(f"Reading dataset: {CSV_PATH} ...")
df = pd.read_csv(CSV_PATH)

print("\n--- DATASET OVERVIEW ---")
print(f"Total Rows: {len(df):,}")
print(f"Total Columns: {len(df.columns)}")
print(f"Columns: {list(df.columns)}")

print("\n--- TARGET LABEL DISTRIBUTION ---")
label_counts = df['label'].value_counts()
print(label_counts)
print(f"Phishing (0): {label_counts.get(0, 0):,} ({label_counts.get(0, 0)/len(df):.2%})")
print(f"Legitimate (1): {label_counts.get(1, 0):,} ({label_counts.get(1, 0)/len(df):.2%})")

print("\n--- DUPLICATES & UNIQUE DOMAINS ---")
print(f"Duplicate full rows: {df.duplicated().sum()}")
if 'URL' in df.columns:
    print(f"Unique URLs: {df['URL'].nunique():,}")
    print(f"Duplicate URLs: {df['URL'].duplicated().sum():,}")
if 'Domain' in df.columns:
    print(f"Unique Domains: {df['Domain'].nunique():,}")
    domain_label_cross = df.groupby('Domain')['label'].nunique()
    conflicting_domains = (domain_label_cross > 1).sum()
    print(f"Domains appearing with BOTH Phishing and Legitimate labels: {conflicting_domains}")

print("\n--- MISSING VALUES IN URL FEATURES ---")
url_features = [
    "URLLength", "DomainLength", "IsDomainIP", "TLDLength", "NoOfSubDomain",
    "HasObfuscation", "NoOfObfuscatedChar", "ObfuscationRatio", "NoOfLettersInURL",
    "LetterRatioInURL", "NoOfDegitsInURL", "DegitRatioInURL", "NoOfEqualsInURL",
    "NoOfQMarkInURL", "NoOfAmpersandInURL", "NoOfOtherSpecialCharsInURL",
    "SpacialCharRatioInURL", "IsHTTPS"
]
missing = df[url_features].isnull().sum()
print(missing[missing > 0] if missing.sum() > 0 else "Zero missing values in 18 URL features!")

print("\n--- SUMMARY STATS OF 18 URL FEATURES ---")
print(df[url_features].describe().round(3).T[['mean', 'std', 'min', '50%', 'max']])
