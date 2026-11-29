"""
Train a TF-IDF + Logistic Regression baseline classifier.

Usage:
    python ml/baseline/train.py --data data/labeled/tickets.csv
"""

import argparse

# from sklearn.feature_extraction.text import TfidfVectorizer
# from sklearn.linear_model import LogisticRegression
# from sklearn.model_selection import train_test_split
# from sklearn.metrics import classification_report
# import pandas as pd
# import joblib


def main():
    parser = argparse.ArgumentParser(description="Train baseline classifier")
    parser.add_argument("--data", required=True, help="Path to labeled CSV")
    args = parser.parse_args()

    print(f"[Baseline] Would train on {args.data}")
    # TODO: load data, vectorize, train, evaluate, save model


if __name__ == "__main__":
    main()
