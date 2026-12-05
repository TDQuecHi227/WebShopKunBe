"""
Seed database with sample products from seed-products.json
"""
import json
import os
from pathlib import Path

from app.db import SessionLocal, engine, Base
from app.models import Product


def load_seed_data():
    """Load seed products from JSON file."""
    seed_path = Path(__file__).parent.parent.parent / "seed" / "seed-products.json"
    
    if not seed_path.exists():
        raise FileNotFoundError(f"Seed file not found: {seed_path}")
    
    with open(seed_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    
    return data["products"]


def seed_database():
    """Seed the database with sample products."""
    # Create tables
    Base.metadata.create_all(bind=engine)
    
    # Load seed data
    products_data = load_seed_data()
    
    # Create session
    db = SessionLocal()
    
    try:
        # Clear existing products (but keep orders)
        db.query(Product).delete()
        db.commit()
        
        # Add products from seed data
        for p in products_data:
            product = Product(
                id=None,  # Auto-increment
                name=p["name"],
                category=p["category"],
                grade=p["grade"],
                battery=p.get("battery"),  # None for accessories
                price=p["price"],
                stock=p["stock"],
                description=p.get("description", ""),
                image=p.get("image", "")
            )
            db.add(product)
        
        db.commit()
        print(f"✓ Seeded {len(products_data)} products successfully!")
        
    except Exception as e:
        db.rollback()
        print(f"✗ Error seeding database: {e}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()