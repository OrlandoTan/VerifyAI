import pytest

from verifyai.lab.metrics import auroc
from verifyai.lab.pairs import PAIRS


def test_auroc_perfect_tied_and_backwards():
    assert auroc([0.9, 0.8], [0.1, 0.2]) == 1.0
    assert auroc([0.5], [0.5]) == 0.5
    assert auroc([0.1], [0.9]) == 0.0


def test_auroc_needs_both_groups():
    with pytest.raises(ValueError):
        auroc([], [0.1])


def test_pairs_are_well_formed():
    assert {group for group, *_ in PAIRS} == {"same", "diff", "none"}
    assert all(a != b for _, _, a, b in PAIRS)
    diff_categories = {category for group, category, _, _ in PAIRS if group == "diff"}
    assert {"value", "year", "count", "crossing", "direction", "region", "negation"} <= diff_categories
