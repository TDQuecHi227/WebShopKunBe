"""
Order routes
"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
import secrets

from app.db import get_db
from app.models import Order, OrderLine, Product
from app.schemas import OrderResponse, OrderCreate, OrderUpdateStatus
from app.rules import calculate_shipping, validate_cart, reduce_stock, restore_stock

router = APIRouter()


def generate_order_code() -> str:
    """Generate a unique order code."""
    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
    random_part = secrets.token_hex(3).upper()
    return f"ORD-{timestamp}-{random_part}"


@router.get("/orders", response_model=List[OrderResponse])
def get_orders(db: Session = Depends(get_db)):
    """
    Get all orders, newest first (admin).
    """
    orders = db.query(Order).order_by(Order.created_date.desc()).all()
    return orders


@router.get("/orders/{order_id}", response_model=OrderResponse)
def get_order(order_id: int, db: Session = Depends(get_db)):
    """
    Get a single order by ID.
    """
    order = db.query(Order).filter(Order.id == order_id).first()
    
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    return order


@router.post("/orders", response_model=OrderResponse)
def create_order(order_data: OrderCreate, db: Session = Depends(get_db)):
    """
    Create a new order (checkout).
    """
    # Validate required fields
    if not all([
        order_data.customer_name,
        order_data.customer_phone,
        order_data.customer_email,
        order_data.customer_address
    ]):
        raise HTTPException(
            status_code=400,
            detail="All customer fields are required"
        )
    
    # Get products for validation
    product_ids = [line.product_id for line in order_data.lines]
    products = db.query(Product).filter(Product.id.in_(product_ids)).all()
    
    # Validate cart
    cart_items = [
        {"product_id": line.product_id, "quantity": line.quantity}
        for line in order_data.lines
    ]
    is_valid, error_message = validate_cart(cart_items, products)
    
    if not is_valid:
        raise HTTPException(status_code=400, detail=error_message)
    
    # Calculate totals
    subtotal = sum(line.unit_price * line.quantity for line in order_data.lines)
    shipping_fee = calculate_shipping(subtotal)
    total = subtotal + shipping_fee
    
    # Create order
    order = Order(
        order_code=generate_order_code(),
        customer_name=order_data.customer_name,
        customer_phone=order_data.customer_phone,
        customer_email=order_data.customer_email,
        customer_address=order_data.customer_address,
        lines=[line.model_dump() for line in order_data.lines],
        shipping_fee=shipping_fee,
        total=total,
        status="New"
    )
    
    db.add(order)
    
    # Create order lines
    for line_data in order_data.lines:
        order_line = OrderLine(
            order=order,
            product_id=line_data.product_id,
            quantity=line_data.quantity,
            unit_price=line_data.unit_price
        )
        db.add(order_line)
    
    # Reduce stock
    reduce_stock(products, cart_items)
    
    db.commit()
    db.refresh(order)
    
    return order


@router.put("/orders/{order_id}/status", response_model=OrderResponse)
def update_order_status(
    order_id: int,
    status_update: OrderUpdateStatus,
    db: Session = Depends(get_db)
):
    """
    Update order status (admin).
    If status changes to Cancelled, restore stock.
    """
    order = db.query(Order).filter(Order.id == order_id).first()
    
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    old_status = order.status
    new_status = status_update.status
    
    # Validate status
    valid_statuses = ["New", "Shipping", "Completed", "Cancelled"]
    if new_status not in valid_statuses:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid status. Must be one of: {', '.join(valid_statuses)}"
        )
    
    # Update status
    order.status = new_status
    
    # Restore stock if cancelled
    if new_status == "Cancelled" and old_status != "Cancelled":
        product_ids = [line["product_id"] for line in order.lines]
        products = db.query(Product).filter(Product.id.in_(product_ids)).all()
        restore_stock(products, order.lines)
    
    db.commit()
    db.refresh(order)
    
    return order
