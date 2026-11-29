"""
Evaluation harness — compare the LLM pipeline and the baseline
on the hand-labeled eval set.

Metrics: accuracy, precision, recall, F1, latency, cost.
"""


def evaluate_baseline(predictions, labels):
    """Compute classification metrics for the baseline."""
    # TODO
    pass


def evaluate_llm(predictions, labels):
    """Compute classification metrics + cost for the LLM pipeline."""
    # TODO
    pass


if __name__ == "__main__":
    print("[Eval] Evaluation harness stub — no data yet")
