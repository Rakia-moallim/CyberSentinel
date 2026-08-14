import logging
from fastapi import APIRouter
from sqlalchemy import text
from app.db.session import AsyncSessionLocal
from app.core.redis import get_redis_client
from app.schemas.health import HealthCheckResponse

logger = logging.getLogger("cybersentinel.health")
router = APIRouter()


@router.get("/health", response_model=HealthCheckResponse, status_code=200)
async def health_check() -> HealthCheckResponse:
    db_status = "healthy"
    redis_status = "healthy"

    # Check Database connection
    try:
        async with AsyncSessionLocal() as session:
            result = await session.execute(text("SELECT 1"))
            if result.scalar() != 1:
                db_status = "unhealthy"
    except Exception as e:
        logger.error(f"Database health check failed: {e}")
        db_status = "unhealthy"

    # Check Redis connection
    try:
        client = await get_redis_client()
        pong = await client.ping()
        if not pong:
            redis_status = "unhealthy"
    except Exception as e:
        logger.error(f"Redis health check failed: {e}")
        redis_status = "unhealthy"

    overall_status = (
        "healthy"
        if (db_status == "healthy" and redis_status == "healthy")
        else "degraded"
    )

    return HealthCheckResponse(
        status=overall_status,
        database=db_status,
        redis=redis_status,
    )
