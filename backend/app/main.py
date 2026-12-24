from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exception_handlers import request_validation_exception_handler
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import validate_security_configuration
from app.database import Base, engine, ensure_creative_image_columns, test_database_connection
from app.models.user import User  # Ensure models are loaded before create_all
from app.models.campaign import Campaign
from app.models.creative import Creative
from app.models.audience_analysis import AudienceAnalysisRun
from app.models.campaign_performance import CampaignPerformanceDaily
from app.routers.auth import router as auth_router
from app.routers.campaigns import router as campaigns_router
from app.routers.creative import router as creative_router
from app.routers.audience_analysis import router as audience_analysis_router
from app.routers.campaign_performance import router as campaign_performance_router

_REGISTERED_MODELS = (User, Campaign, Creative, AudienceAnalysisRun, CampaignPerformanceDaily)


@asynccontextmanager
async def lifespan(app: FastAPI):
    validate_security_configuration()
    Base.metadata.create_all(bind=engine)
    ensure_creative_image_columns()
    yield


app = FastAPI(
    title="AdGenie API",
    description="AI-Powered Marketing Intelligence Platform",
    version="1.0.0",
    lifespan=lifespan
)

@app.exception_handler(RequestValidationError)
async def validation_error(request: Request, exc: RequestValidationError):
    # Default validation responses can echo a whole request, including reset tokens.
    if request.url.path.startswith("/api/auth/"):
        detail = [{"loc": err["loc"], "msg": err["msg"], "type": err["type"]}
                  for err in exc.errors()]
        return JSONResponse(status_code=422, content={"detail": detail})
    return await request_validation_exception_handler(request, exc)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(auth_router)
app.include_router(campaigns_router)
app.include_router(creative_router)
app.include_router(audience_analysis_router)
app.include_router(campaign_performance_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to AdGenie API",
        "status": "running"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "AdGenie Backend"
    }


@app.get("/api/health/database")
def database_health_check():
    database_connected = test_database_connection()

    if database_connected:
        return {
            "status": "connected",
            "database": "MySQL",
            "message": "Database connection successful"
        }

    return {
        "status": "error",
        "database": "MySQL",
        "message": "Database connection failed"
    }
