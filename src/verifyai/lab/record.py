"""Record experiment runs so results are never lost or overwritten.

Every call to ``record_run`` writes one new JSON file to ``playground/results/`` containing the
results plus what is needed to repeat the run: library versions, Python version, platform and
the git commit. Notebook outputs are stripped from git, so these files are the record.
"""

from __future__ import annotations

import json
import platform
import subprocess
import sys
from datetime import datetime, timezone
from importlib import metadata
from pathlib import Path

TRACKED_PACKAGES = ("sentence-transformers", "transformers", "torch", "numpy")


def repo_root(start: Path | str | None = None) -> Path:
    """Walk up from ``start`` (default: the current directory) to the folder with pyproject.toml."""
    here = Path(start or Path.cwd()).resolve()
    for folder in (here, *here.parents):
        if (folder / "pyproject.toml").exists():
            return folder
    raise RuntimeError(f"No pyproject.toml found at or above {here}")


def _package_version(name: str) -> str | None:
    try:
        return metadata.version(name)
    except metadata.PackageNotFoundError:
        return None


def _git(*args: str, cwd: Path) -> str | None:
    try:
        done = subprocess.run(
            ["git", *args], cwd=cwd, capture_output=True, text=True, check=True
        )
        return done.stdout.strip()
    except Exception:
        return None


def record_run(
    experiment: str,
    hypothesis: str,
    results: dict,
    *,
    params: dict | None = None,
    notes: str = "",
) -> Path:
    """Save one run and return the path of the JSON file.

    experiment: id such as "exp001_embedding_similarity".
    hypothesis: id such as "H001".
    results:    anything JSON-serialisable (scores, tables, counts).
    params:     settings that produced the results (model name, thresholds, seed).
    notes:      one or two lines on what you observed.
    """
    root = repo_root()
    now = datetime.now(timezone.utc)
    status = _git("status", "--porcelain", cwd=root)
    record = {
        "experiment": experiment,
        "hypothesis": hypothesis,
        "recorded_at_utc": now.isoformat(timespec="seconds"),
        "params": params or {},
        "results": results,
        "notes": notes,
        "environment": {
            "python": sys.version.split()[0],
            "platform": platform.platform(),
            "packages": {name: _package_version(name) for name in TRACKED_PACKAGES},
            "git_commit": _git("rev-parse", "HEAD", cwd=root),
            "git_dirty": bool(status) if status is not None else None,
        },
    }
    out_dir = root / "playground" / "results"
    out_dir.mkdir(parents=True, exist_ok=True)
    stamp = f"{now:%Y%m%dT%H%M%SZ}"
    path = out_dir / f"{experiment}_{stamp}.json"
    counter = 1
    while path.exists():  # two runs in the same second must never overwrite each other
        path = out_dir / f"{experiment}_{stamp}_{counter}.json"
        counter += 1
    path.write_text(json.dumps(record, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return path
