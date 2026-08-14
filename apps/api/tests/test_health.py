from unittest.mock import AsyncMock, patch
import pytest
from httpx import ASGITransport, AsyncClient
from app.main import app


@pytest.mark.asyncio
async def test_root_endpoint():
    async with AsyncClient(
        transport=ASGITransport(app=app), base_url="http://test"
    ) as ac:
        response = await ac.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "CyberSentinel API"
    assert data["status"] == "online"


@pytest.mark.asyncio
@patch("app.api.v1.endpoints.health.get_redis_client")
@patch("app.api.v1.endpoints.health.AsyncSessionLocal")
async def test_health_check_endpoint_healthy(mock_session_factory, mock_redis_func):
    # Mock DB session
    mock_session = AsyncMock()
    mock_result = AsyncMock()
    mock_result.scalar.return_value = 1
    mock_session.execute.return_value = mock_result
    mock_session_factory.return_value.__aenter__.return_value = mock_session

    # Mock Redis client
    mock_redis = AsyncMock()
    mock_redis.ping.return_value = True
    mock_redis_func.return_value = mock_redis

    async with AsyncClient(
        transport=ASGITransport(app=app), base_url="http://test"
    ) as ac:
        response = await ac.get("/api/v1/health")

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["database"] == "healthy"
    assert data["redis"] == "healthy"
