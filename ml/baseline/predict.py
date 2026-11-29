"""
Load the trained baseline model and predict on new ticket text.
"""


def predict(text: str) -> dict:
    """Return category and priority prediction (stub)."""
    # TODO: load saved model, vectorize text, predict
    return {"category": "unknown", "priority": "P3"}


if __name__ == "__main__":
    import sys
    text = " ".join(sys.argv[1:]) or "My account is locked and I cannot log in."
    print(predict(text))
