"""Labelled sentence pairs for playground experiments.

Each pair is (group, category, sentence_a, sentence_b):
  same  - same fact, different wording (a verifier should call these agreement)
  diff  - different fact, near-identical wording (a verifier must flag these)
  none  - unrelated sentences (sets the floor)

Sentences are modelled on the real chart descriptions in the team's three-model comparison.
Add pairs here and every experiment that imports this module picks them up.
"""

from __future__ import annotations

Pair = tuple[str, str, str, str]

PAIRS: list[Pair] = [
    # Same fact, different wording
    ("same", "paraphrase", "Internet use increased in every region.",
     "Every region saw growth in internet use."),
    ("same", "paraphrase", "North America had the highest internet use at about 96%.",
     "About 96% of people in North America used the internet, the highest of any region."),
    ("same", "paraphrase", "Sub-Saharan Africa stayed the lowest region throughout.",
     "Throughout the period, Sub-Saharan Africa had the lowest share."),
    ("same", "paraphrase", "South Asia rose sharply after 2018.",
     "After 2018, South Asia increased steeply."),
    ("same", "paraphrase", "The world average reached about 73% in 2025.",
     "By 2025 the global average was roughly 73%."),
    ("same", "paraphrase", "The vertical axis runs from 0% to 100%.",
     "The y-axis spans 0 to 100 percent."),
    ("same", "paraphrase", "BMR is the largest segment, from 0% to 70%.",
     "The biggest block is BMR, covering the bottom 70% of the bar."),
    ("same", "paraphrase", "EAT is the smallest segment at the top of the bar.",
     "At the top of the bar, EAT is the smallest part."),
    # Different fact: changed value
    ("diff", "value", "The world average reached about 73% in 2025.",
     "The world average reached about 74% in 2025."),
    ("diff", "value", "South Asia reached about 67% in 2025.",
     "South Asia reached about 68% in 2025."),
    ("diff", "value", "Sub-Saharan Africa reached about 36% in 2025.",
     "Sub-Saharan Africa reached about 63% in 2025."),
    ("diff", "value", "North America reached about 96% in 2025.",
     "North America reached about 86% in 2025."),
    ("diff", "value", "NEAT occupies 15% of the bar, from 70% to 85%.",
     "NEAT occupies 25% of the bar, from 70% to 95%."),
    ("diff", "value", "TEF occupies 10% of the bar.", "TEF occupies 20% of the bar."),
    # Different fact: changed year
    ("diff", "year", "The chart runs from 2004 to 2025.", "The chart runs from 2004 to 2026."),
    ("diff", "year", "South Asia jumped from 21% in 2018 to 43% in 2020.",
     "South Asia jumped from 21% in 2008 to 43% in 2010."),
    ("diff", "year", "North America started at about 68% in 2004.",
     "North America started at about 68% in 2014."),
    ("diff", "year", "The data source is the World Bank, 2026.",
     "The data source is the World Bank, 2016."),
    # Different fact: changed count
    ("diff", "count", "The chart has eight lines, one per region plus the world.",
     "The chart has seven lines, one per region plus the world."),
    ("diff", "count", "The bar is divided into four segments.",
     "The bar is divided into five segments."),
    ("diff", "count", "Two blue brackets appear on the right side.",
     "Three blue brackets appear on the right side."),
    # Different fact: changed crossing point
    ("diff", "crossing", "South Asia passes MENA around 2024.", "South Asia passes MENA around 2018."),
    ("diff", "crossing", "East Asia and Pacific passes Latin America around 2020.",
     "East Asia and Pacific passes Latin America around 2015."),
    # Different fact: reversed direction
    ("diff", "direction", "South Asia rose sharply after 2018.", "South Asia fell sharply after 2018."),
    ("diff", "direction", "North America started highest and increased slowly.",
     "North America started highest and decreased slowly."),
    ("diff", "direction", "The largest segment is at the bottom of the bar.",
     "The largest segment is at the top of the bar."),
    # Different fact: wrong region
    ("diff", "region", "Sub-Saharan Africa stayed the lowest region throughout.",
     "South Asia stayed the lowest region throughout."),
    ("diff", "region", "North America had the highest internet use at about 96%.",
     "Europe had the highest internet use at about 96%."),
    # Different fact: negation
    ("diff", "negation", "Internet use increased in every region.",
     "Internet use did not increase in every region."),
    ("diff", "negation", "South Asia overtook MENA by 2025.", "South Asia did not overtake MENA by 2025."),
    ("diff", "negation", "The chart includes a world average line.",
     "The chart does not include a world average line."),
    # Unrelated
    ("none", "unrelated", "Internet use increased in every region.",
     "BMR is the largest component of daily energy use."),
    ("none", "unrelated", "The vertical axis runs from 0% to 100%.",
     "Exercise burns calories during running and cycling."),
    ("none", "unrelated", "South Asia rose sharply after 2018.", "TEF is the energy used to digest food."),
]
