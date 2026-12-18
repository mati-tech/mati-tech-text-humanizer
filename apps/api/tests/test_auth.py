from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_auth_me_requires_bearer_token() -> None:
    response = client.get("/api/v1/auth/me")
    assert response.status_code == 401
    assert response.json()["detail"] == "Authentication required"


def test_auth_me_requires_supabase_configuration(monkeypatch) -> None:
    from app.core.config import get_settings

    get_settings.cache_clear()
    monkeypatch.delenv("SUPABASE_URL", raising=False)
    response = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": "Bearer malformed"},
    )
    assert response.status_code == 503
    assert response.json()["detail"] == "Authentication is not configured"
    get_settings.cache_clear()
