"""
Product routes
"""
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from app.db import get_db
from app.models import Product
from app.schemas import ProductResponse, ProductCreate, ProductUpdate

router = APIRouter()


@router.get("/products", response_model=List[ProductResponse])
def get_products(
    search: Optional[str] = Query(None, description="Search by name (case-insensitive)"),
    category: Optional[str] = Query(None, description="Filter by category"),
    grade: Optional[str] = Query(None, description="Filter by grade"),
    db: Session = Depends(get_db)
):
    """
    Get all products with optional search and filters.
    """
    query = db.query(Product)
    
    # Search by name (case-insensitive)
    if search:
        query = query.filter(Product.name.ilike(f"%{search}%"))
    
    # Filter by category
    if category:
        query = query.filter(Product.category == category)
    
    # Filter by grade
    if grade:
        query = query.filter(Product.grade == grade)
    
    products = query.all()
    return products


@router.get("/products/{product_id}", response_model=ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db)):
    """
    Get a single product by ID.
    """
    product = db.query(Product).filter(Product.id == product_id).first()
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return product


@router.post("/products", response_model=ProductResponse)
def create_product(product_data: ProductCreate, db: Session = Depends(get_db)):
    """
    Create a new product (admin).
    """
    product = Product(**product_data.model_dump())
    db.add(product)
    db.commit()
    db.refresh(product)
    return product


@router.put("/products/{product_id}", response_model=ProductResponse)
def update_product(
    product_id: int,
    product_data: ProductUpdate,
    db: Session = Depends(get_db)
):
    """
    Update a product (admin).
    """
    product = db.query(Product).filter(Product.id == product_id).first()
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Update only provided fields
    update_data = product_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(product, field, value)
    
    db.commit()
    db.refresh(product)
    return product


@router.delete("/products/{product_id}")
def delete_product(product_id: int, db: Session = Depends(get_db)):
    """
    Delete a product (admin).
    """
    product = db.query(Product).filter(Product.id == product_id).first()
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    db.delete(product)
    db.commit()
    return {"message": "Product deleted successfully"}
