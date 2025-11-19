import io
import os
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from backend.main import app, processed_files, upload_dir, output_dir

PROJECT_ROOT = Path(__file__).resolve().parents[2]
SAMPLE_FILE = PROJECT_ROOT / "sample-cgats.txt"


def cleanup_directory(path: str):
    if not os.path.exists(path):
        return
    for entry in os.listdir(path):
        file_path = os.path.join(path, entry)
        if os.path.isfile(file_path):
            os.remove(file_path)


@pytest.fixture(autouse=True)
def cleanup():
    yield
    processed_files.clear()
    cleanup_directory(upload_dir)
    cleanup_directory(output_dir)


@pytest.fixture
def client():
    return TestClient(app)


def test_health_check(client):
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"


def upload_sample_file(client):
    with SAMPLE_FILE.open("rb") as file_obj:
        response = client.post(
            "/upload",
            files={"file": ("sample-cgats.txt", file_obj, "text/plain")},
        )
    assert response.status_code == 200
    return response.json()["session_id"], response.json()["data"]


def test_upload_cgats_file_returns_session_and_data(client):
    session_id, data = upload_sample_file(client)
    assert session_id is not None
    assert isinstance(data, list)
    assert len(data) > 0
    assert "SAMPLE_ID" in data[0]


def test_upload_rejects_invalid_extension(client):
    fake_file = io.BytesIO(b"not a cgats file")
    response = client.post(
        "/upload",
        files={"file": ("invalid.pdf", fake_file, "application/pdf")},
    )
    assert response.status_code == 400
    assert "File must be" in response.json()["detail"]


def test_smooth_endpoint_returns_smoothed_data(client):
    session_id, data = upload_sample_file(client)
    response = client.post(
        "/smooth",
        json={"session_id": session_id, "smoothness": 1.5},
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["smoothness"] == pytest.approx(1.5)
    assert "smoothed_data" in payload
    assert len(payload["smoothed_data"]) == len(data)
    assert payload["output_filename"].endswith("_smoothed.txt")


def test_smooth_endpoint_requires_existing_session(client):
    response = client.post(
        "/smooth", json={"session_id": "missing", "smoothness": 1.0}
    )
    assert response.status_code == 404


def test_download_endpoint_returns_file(client):
    session_id, _ = upload_sample_file(client)
    smooth_response = client.post(
        "/smooth",
        json={"session_id": session_id, "smoothness": 1.0},
    )
    assert smooth_response.status_code == 200

    response = client.get(f"/download/{session_id}")
    assert response.status_code == 200
    assert "text/plain" in response.headers["content-type"]
    assert response.headers["content-disposition"].endswith("_smoothed.txt")


def test_download_requires_processed_file(client):
    session_id, _ = upload_sample_file(client)
    response = client.get(f"/download/{session_id}")
    assert response.status_code == 404
