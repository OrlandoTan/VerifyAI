"""Small, dependency-free metrics for playground experiments."""

from __future__ import annotations

from collections.abc import Sequence


def auroc(positive: Sequence[float], negative: Sequence[float]) -> float:
    """Chance that a random positive scores higher than a random negative (ties count half).

    1.0 means the scores separate the two groups perfectly, 0.5 means they cannot tell them
    apart, and 0.0 means they are perfectly backwards.
    """
    if not positive or not negative:
        raise ValueError("auroc needs at least one positive and one negative score")
    wins = 0.0
    for p in positive:
        for n in negative:
            wins += 1.0 if p > n else 0.5 if p == n else 0.0
    return wins / (len(positive) * len(negative))
