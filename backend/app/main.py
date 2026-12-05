"""
Take Ownership Backend API
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path

from app.routes import products, orders

app = FastAPI(
    title="Take Ownership API",
    description="API for Take Ownership refurbished device shop",
    version="0.1.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for images
seed_path = Path(__file__).parent.parent.parent / "seed"
if seed_path.exists():
    app.mount("/seed", StaticFiles(directory=str(seed_path)), name="seed")

# Include routers
app.include_router(products.router, prefix="/api", tags=["products"])
app.include_router(orders.router, prefix="/api", tags=["orders"])


@app.get("/")
def read_root():
    return {"message": "Take Ownership API", "version": "0.1.0"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
