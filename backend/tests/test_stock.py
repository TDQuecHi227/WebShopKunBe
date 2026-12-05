"""
Tests for stock validation rules.
"""
import pytest
from app.rules import (
    can_purchase,
    validate_cart_item,
    validate_cart,
    reduce_stock,
    restore_stock
)


class TestCanPurchase:
    """Test can_purchase function."""
    
    def test_can_purchase_available_stock(self):
        """Can purchase when stock is available."""
        assert can_purchase(stock=5, quantity=3) is True
    
    def test_cannot_purchase_out_of_stock(self):
        """Cannot purchase when out of stock."""
        assert can_purchase(stock=0, quantity=1) is False
    
    def test_cannot_purchase_exceed_stock(self):
        """Cannot purchase more than stock."""
        assert can_purchase(stock=5, quantity=10) is False
    
    def test_can_purchase_exact_stock(self):
        """Can purchase exact amount of stock."""
        assert can_purchase(stock=5, quantity=5) is True


class TestValidateCartItem:
    """Test validate_cart_item function."""
    
    def test_valid_item(self):
        """Valid item passes validation."""
        is_valid, error = validate_cart_item(stock=5, quantity=2)
        assert is_valid is True
        assert error == ""
    
    def test_out_of_stock(self):
        """Out of stock item fails validation."""
        is_valid, error = validate_cart_item(stock=0, quantity=1)
        assert is_valid is False
        assert "out of stock" in error.lower()
    
    def test_quantity_exceeds_stock(self):
        """Quantity exceeding stock fails validation."""
        is_valid, error = validate_cart_item(stock=3, quantity=5)
        assert is_valid is False
        assert "only" in error.lower() and "available" in error.lower()
    
    def test_max_quantity_allowed(self):
        """Exact stock quantity is allowed."""
        is_valid, error = validate_cart_item(stock=5, quantity=5)
        assert is_valid is True


class TestValidateCart:
    """Test validate_cart function."""
    
    def test_valid_cart(self):
        """Valid cart passes validation."""
        # Mock product class
        class MockProduct:
            def __init__(self, id, stock, name="Product"):
                self.id = id
                self.stock = stock
                self.name = name
        
        products = [MockProduct(1, 10), MockProduct(2, 5)]
        cart_items = [
            {"product_id": 1, "quantity": 2},
            {"product_id": 2, "quantity": 3}
        ]
        
        is_valid, error = validate_cart(cart_items, products)
        assert is_valid is True
        assert error == ""
    
    def test_cart_with_out_of_stock_item(self):
        """Cart with out of stock item fails validation."""
        class MockProduct:
            def __init__(self, id, stock, name="Product"):
                self.id = id
                self.stock = stock
                self.name = name
        
        products = [MockProduct(1, 10), MockProduct(2, 0, "Out of Stock Product")]
        cart_items = [
            {"product_id": 2, "quantity": 1}
        ]
        
        is_valid, error = validate_cart(cart_items, products)
        assert is_valid is False
    
    def test_cart_with_exceeded_quantity(self):
        """Cart with quantity exceeding stock fails."""
        class MockProduct:
            def __init__(self, id, stock, name="Product"):
                self.id = id
                self.stock = stock
                self.name = name
        
        products = [MockProduct(1, 3, "Test Product")]
        cart_items = [
            {"product_id": 1, "quantity": 5}
        ]
        
        is_valid, error = validate_cart(cart_items, products)
        assert is_valid is False
        assert "Test Product" in error
    
    def test_cart_with_invalid_product_id(self):
        """Cart with invalid product ID fails validation."""
        class MockProduct:
            def __init__(self, id, stock, name="Product"):
                self.id = id
                self.stock = stock
                self.name = name
        
        products = [MockProduct(1, 10)]
        cart_items = [
            {"product_id": 999, "quantity": 1}
        ]
        
        is_valid, error = validate_cart(cart_items, products)
        assert is_valid is False
        assert "not found" in error.lower()


class TestReduceStock:
    """Test reduce_stock function."""
    
    def test_reduce_stock(self):
        """Stock is reduced correctly after order."""
        class MockProduct:
            def __init__(self, id, stock):
                self.id = id
                self.stock = stock
        
        products = [MockProduct(1, 10), MockProduct(2, 5)]
        order_lines = [
            {"product_id": 1, "quantity": 3},
            {"product_id": 2, "quantity": 2}
        ]
        
        reduce_stock(products, order_lines)
        
        assert products[0].stock == 7  # 10 - 3
        assert products[1].stock == 3  # 5 - 2
    
    def test_stock_not_go_negative(self):
        """Stock does not go below zero."""
        class MockProduct:
            def __init__(self, id, stock):
                self.id = id
                self.stock = stock
        
        products = [MockProduct(1, 2)]
        order_lines = [
            {"product_id": 1, "quantity": 5}
        ]
        
        reduce_stock(products, order_lines)
        
        assert products[0].stock == 0  # max(0, 2 - 5)


class TestRestoreStock:
    """Test restore_stock function."""
    
    def test_restore_stock(self):
        """Stock is restored when order is cancelled."""
        class MockProduct:
            def __init__(self, id, stock):
                self.id = id
                self.stock = stock
        
        products = [MockProduct(1, 5), MockProduct(2, 2)]
        order_lines = [
            {"product_id": 1, "quantity": 3},
            {"product_id": 2, "quantity": 2}
        ]
        
        restore_stock(products, order_lines)
        
        assert products[0].stock == 8  # 5 + 3
        assert products[1].stock == 4  # 2 + 2
    
    def test_restore_stock_multiple_times(self):
        """Stock can be restored multiple times safely."""
        class MockProduct:
            def __init__(self, id, stock):
                self.id = id
                self.stock = stock
        
        products = [MockProduct(1, 5)]
        order_lines = [
            {"product_id": 1, "quantity": 3}
        ]
        
        # First restore
        restore_stock(products, order_lines)
        assert products[0].stock == 8
        
        # Second restore
        restore_stock(products, order_lines)
        assert products[0].stock == 11