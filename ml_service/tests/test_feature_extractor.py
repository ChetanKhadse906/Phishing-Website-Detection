import unittest
import os
import sys
import pandas as pd

# Add parent directory to path
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, BASE_DIR)

from app import extract_url_features, EXPECTED_FEATURES

class TestFeatureExtractor(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        csv_path = os.path.join(BASE_DIR, 'Dataset', 'Phishing_Dataset.csv')
        cls.df = pd.read_csv(csv_path, nrows=500)

    def test_feature_vector_keys_and_order(self):
        """Verify that extract_url_features produces all 18 expected features."""
        url = "https://www.example.com/test?a=1&b=2"
        feats = extract_url_features(url)
        self.assertEqual(len(feats), 18)
        self.assertEqual(list(feats.keys()), EXPECTED_FEATURES)

    def test_is_domain_ip(self):
        """Verify IP address detection."""
        ip_url = "http://192.168.1.1/login"
        non_ip_url = "https://www.google.com"
        self.assertEqual(extract_url_features(ip_url)["IsDomainIP"], 1)
        self.assertEqual(extract_url_features(non_ip_url)["IsDomainIP"], 0)

    def test_is_https(self):
        """Verify HTTPS detection."""
        https_url = "https://secure.site.org"
        http_url = "http://insecure.site.org"
        self.assertEqual(extract_url_features(https_url)["IsHTTPS"], 1)
        self.assertEqual(extract_url_features(http_url)["IsHTTPS"], 0)

    def test_subdomain_count(self):
        """Verify subdomain calculation."""
        # www.google.com -> 1 subdomain ('www')
        self.assertEqual(extract_url_features("https://www.google.com")["NoOfSubDomain"], 1)
        # sub.domain.example.com -> 2 subdomains
        self.assertEqual(extract_url_features("https://sub.domain.example.com")["NoOfSubDomain"], 2)
        # example.com -> 0 subdomains
        self.assertEqual(extract_url_features("https://example.com")["NoOfSubDomain"], 0)

    def test_special_characters_count(self):
        """Verify counting of '=', '?', '&' and other specials."""
        url = "https://example.com/search?q=test&page=2#top"
        feats = extract_url_features(url)
        self.assertEqual(feats["NoOfEqualsInURL"], 2)
        self.assertEqual(feats["NoOfQMarkInURL"], 1)
        self.assertEqual(feats["NoOfAmpersandInURL"], 1)

    def test_obfuscation_detection(self):
        """Verify percent encoding and hex obfuscation counting."""
        url_clean = "https://example.com/login"
        url_obf = "https://example.com/%20%2F%3A"
        feats_clean = extract_url_features(url_clean)
        feats_obf = extract_url_features(url_obf)
        self.assertEqual(feats_clean["HasObfuscation"], 0)
        self.assertEqual(feats_clean["NoOfObfuscatedChar"], 0)
        self.assertEqual(feats_obf["HasObfuscation"], 1)
        self.assertEqual(feats_obf["NoOfObfuscatedChar"], 3)

    def test_dataset_ground_truth_alignment(self):
        """Compare extracted features against rows from the actual dataset."""
        matches = 0
        tested = 0
        for i in range(min(50, len(self.df))):
            row = self.df.iloc[i]
            url = str(row['URL'])
            feats = extract_url_features(url)
            
            # Key structural features must match dataset exactly
            self.assertEqual(feats['IsDomainIP'], row['IsDomainIP'])
            self.assertEqual(feats['IsHTTPS'], row['IsHTTPS'])
            self.assertEqual(feats['TLDLength'], row['TLDLength'])
            self.assertEqual(feats['NoOfEqualsInURL'], row['NoOfEqualsInURL'])
            self.assertEqual(feats['NoOfQMarkInURL'], row['NoOfQMarkInURL'])
            self.assertEqual(feats['NoOfAmpersandInURL'], row['NoOfAmpersandInURL'])
            tested += 1

        self.assertEqual(tested, 50)

if __name__ == '__main__':
    unittest.main()
