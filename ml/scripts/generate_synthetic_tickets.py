"""
Generate synthetic support tickets for development and testing.
Outputs JSON or CSV to data/seeds/.

Categories: billing, bug, outage, account_access, feature_request, general
Priorities: P0, P1, P2, P3
"""

import json
import random

CATEGORIES = ["billing", "bug", "outage", "account_access", "feature_request", "general"]
PRIORITIES = ["P0", "P1", "P2", "P3"]

TEMPLATES = {
    "billing": [
        "I was charged twice for my subscription this month.",
        "Can I get a refund for the unused portion of my plan?",
        "My invoice shows the wrong amount.",
    ],
    "bug": [
        "The app crashes when I try to upload a file larger than 10 MB.",
        "Search results are not loading on the dashboard.",
        "Push notifications stopped working after the latest update.",
    ],
    "outage": [
        "The entire platform has been down for the past 30 minutes.",
        "I can't reach any of the API endpoints — getting 503 errors.",
        "Our team cannot log in. Is there a service outage?",
    ],
    "account_access": [
        "I forgot my password and the reset email never arrived.",
        "My account was locked after too many login attempts.",
        "I need to change the email address associated with my account.",
    ],
    "feature_request": [
        "It would be great to have dark mode in the dashboard.",
        "Can you add CSV export for the analytics page?",
        "Please support SSO with our company's identity provider.",
    ],
    "general": [
        "How do I upgrade my plan?",
        "Where can I find the API documentation?",
        "I have a question about your data retention policy.",
    ],
}


def generate(n: int = 50) -> list[dict]:
    tickets = []
    for i in range(n):
        cat = random.choice(CATEGORIES)
        tickets.append({
            "id": i + 1,
            "text": random.choice(TEMPLATES[cat]),
            "category": cat,
            "priority": random.choice(PRIORITIES),
        })
    return tickets


if __name__ == "__main__":
    tickets = generate(50)
    out_path = "data/seeds/synthetic_tickets.json"
    with open(out_path, "w") as f:
        json.dump(tickets, f, indent=2)
    print(f"[Seed] Wrote {len(tickets)} tickets to {out_path}")
