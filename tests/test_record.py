import json

from verifyai.lab.record import record_run


def test_record_run_writes_one_json_file(tmp_path, monkeypatch):
    (tmp_path / "pyproject.toml").write_text("")
    monkeypatch.chdir(tmp_path)

    path = record_run("exp_test", "H000", {"x": 1}, params={"model": "m"}, notes="n")

    assert path.parent.resolve() == (tmp_path / "playground" / "results").resolve()
    data = json.loads(path.read_text())
    assert data["experiment"] == "exp_test"
    assert data["hypothesis"] == "H000"
    assert data["results"] == {"x": 1}
    assert "python" in data["environment"]


def test_two_runs_never_overwrite(tmp_path, monkeypatch):
    (tmp_path / "pyproject.toml").write_text("")
    monkeypatch.chdir(tmp_path)

    first = record_run("exp_test", "H000", {"x": 1})
    second = record_run("exp_test", "H000", {"x": 2})

    assert first != second
    assert json.loads(first.read_text())["results"] == {"x": 1}
    assert json.loads(second.read_text())["results"] == {"x": 2}
