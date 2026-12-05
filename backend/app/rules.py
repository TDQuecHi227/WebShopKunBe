"""
Business rules for Take Ownership shop.
"""

# Shipping rules
FREE_SHIPPING_THRESHOLD = 500_000  # VND
SHIPPING_FEE = 30_000  # VND


def calculate_shipping(subtotal: int) -> int:
    """
    Calculate shipping fee based on subtotal.
    Free shipping if subtotal >= 500,000 VND, else 30,000 VND.
    """
    if subtotal >= FREE_SHIPPING_THRESHOLD:
        return 0
    return SHIPPING_FEE


def calculate_total(subtotal: int) -> int:
    """Calculate total = subtotal + shipping."""
    return subtotal + calculate_shipping(subtotal)


# Stock validation
def can_purchase(stock: int, quantity: int) -> bool:
    """Check if quantity can be purchased given current stock."""
    return stock > 0 and quantity <= stock


def validate_cart_item(stock: int, quantity: int) -> tuple[bool, str]:
    """
    Validate a cart item against stock.
    Returns (is_valid, error_message).
    """
    if stock <= 0:
        return False, "Product is out of stock"
    if quantity > stock:
        return False, f"Only {stock} items available"
    return True, ""


def validate_cart(items: list[dict], products: list) -> tuple[bool, str]:
    """
    Validate entire cart.
    items: [{"product_id": int, "quantity": int}]
    products: list of Product objects
    """
    product_map = {p.id: p for p in products}
    
    for item in items:
        product_id = item.get("product_id")
        quantity = item.get("quantity", 1)
        
        if product_id not in product_map:
            return False, f"Product {product_id} not found"
        
        product = product_map[product_id]
        is_valid, error = validate_cart_item(product.stock, quantity)
        if not is_valid:
            return False, f"{product.name}: {error}"
    
    return True, ""


def reduce_stock(products: list, lines: list[dict]) -> None:
    """
    Reduce stock for each line in an order.
    products: list of Product objects
    lines: [{"product_id": int, "quantity": int}]
    """
    product_map = {p.id: p for p in products}
    
    for line in lines:
        product_id = line["product_id"]
        quantity = line["quantity"]
        
        if product_id in product_map:
            product = product_map[product_id]
            product.stock = max(0, product.stock - quantity)


def restore_stock(products: list, lines: list[dict]) -> None:
    """
    Restore stock when an order is cancelled.
    products: list of Product objects
    lines: [{"product_id": int, "quantity": int}]
    """
    product_map = {p.id: p for p in products}
    
    for line in lines:
        product_id = line["product_id"]
        quantity = line["quantity"]
        
        if product_id in product_map:
            product = product_map[product_id]
            product.stock += quantity


# Grade definitions
GRADE_INFO = {
    "A": {"name": "Like new", "color": "#22c55e"},      # Green
    "B": {"name": "Light wear", "color": "#eab308"},    # Yellow
    "C": {"name": "Visible wear", "color": "#f97316"},  # Orange
    "Parts": {"name": "For parts", "color": "#ef4444"}, # Red
}


def get_grade_info(grade: str) -> dict:
    """Get grade display info."""
    return GRADE_INFO.get(grade, {"name": "Unknown", "color": "#6b7280"})