from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime


# Product schemas
class ProductBase(BaseModel):
    name: str
    category: str
    grade: str
    battery: Optional[int] = None
    price: int
    stock: int = 0
    description: Optional[str] = None
    image: Optional[str] = None


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    grade: Optional[str] = None
    battery: Optional[int] = None
    price: Optional[int] = None
    stock: Optional[int] = None
    description: Optional[str] = None
    image: Optional[str] = None


class ProductResponse(ProductBase):
    id: int

    class Config:
        from_attributes = True


# Order line schemas
class OrderLineBase(BaseModel):
    product_id: int
    quantity: int
    unit_price: int


class OrderLineCreate(OrderLineBase):
    pass


class OrderLineResponse(OrderLineBase):
    id: int
    order_id: int

    class Config:
        from_attributes = True


# Order schemas
class OrderCreate(BaseModel):
    customer_name: str
    customer_phone: str
    customer_email: str
    customer_address: str
    lines: List[OrderLineCreate]


class OrderUpdateStatus(BaseModel):
    status: str  # New, Shipping, Completed, Cancelled


class OrderResponse(BaseModel):
    id: int
    order_code: str
    customer_name: str
    customer_phone: str
    customer_email: str
    customer_address: str
    lines: List[dict]  # {product_id, quantity, unit_price}
    shipping_fee: int
    total: int
    status: str
    created_date: datetime

    class Config:
        from_attributes = True


# Cart schemas
class CartItem(BaseModel):
    product_id: int
    quantity: int = 1


class CartUpdate(BaseModel):
    product_id: int
    quantity: int