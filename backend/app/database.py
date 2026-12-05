from app.db import engine, Base
from app.models import Product, Order, OrderLine


def create_tables():
    """Create all database tables."""
    Base.metadata.create_all(bind=engine)


def drop_tables():
    """Drop all database tables."""
    Base.metadata.drop_all(bind=engine)


if __name__ == "__main__":
    create_tables()
    print("Database tables created successfully!")