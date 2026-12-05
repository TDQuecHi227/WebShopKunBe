from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)  # Laptop, Phone, Tablet, Accessory
    grade = Column(String, nullable=False)  # A, B, C, Parts
    battery = Column(Integer, nullable=True)  # 0-100, null for accessories
    price = Column(Integer, nullable=False)  # VND
    stock = Column(Integer, nullable=False, default=0)
    description = Column(String, nullable=True)
    image = Column(String, nullable=True)  # path relative to seed/

    order_lines = relationship("OrderLine", back_populates="product")


class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    order_code = Column(String, unique=True, nullable=False)
    customer_name = Column(String, nullable=False)
    customer_phone = Column(String, nullable=False)
    customer_email = Column(String, nullable=False)
    customer_address = Column(String, nullable=False)
    lines = Column(JSON, nullable=False)  # Array of {product_id, quantity, unit_price}
    shipping_fee = Column(Integer, nullable=False)
    total = Column(Integer, nullable=False)
    status = Column(String, nullable=False, default="New")  # New, Shipping, Completed, Cancelled
    created_date = Column(DateTime, default=datetime.utcnow)

    order_lines = relationship("OrderLine", back_populates="order")


class OrderLine(Base):
    __tablename__ = "order_lines"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    quantity = Column(Integer, nullable=False)
    unit_price = Column(Integer, nullable=False)

    order = relationship("Order", back_populates="order_lines")
    product = relationship("Product", back_populates="order_lines")