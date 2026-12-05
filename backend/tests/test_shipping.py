"""
Tests for shipping calculation rules.
"""
import pytest
from app.rules import calculate_shipping, calculate_total, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE


class TestShippingCalculation:
    """Test shipping fee calculation."""
    
    def test_free_shipping_at_threshold(self):
        """Shipping is free when subtotal equals threshold."""
        subtotal = FREE_SHIPPING_THRESHOLD
        assert calculate_shipping(subtotal) == 0
    
    def test_free_shipping_above_threshold(self):
        """Shipping is free when subtotal exceeds threshold."""
        subtotal = FREE_SHIPPING_THRESHOLD + 100_000
        assert calculate_shipping(subtotal) == 0
    
    def test_charged_shipping_below_threshold(self):
        """Shipping fee applies when subtotal is below threshold."""
        subtotal = FREE_SHIPPING_THRESHOLD - 100_000
        assert calculate_shipping(subtotal) == SHIPPING_FEE
    
    def test_charged_shipping_at_zero(self):
        """Shipping fee applies when subtotal is zero."""
        subtotal = 0
        assert calculate_shipping(subtotal) == SHIPPING_FEE
    
    def test_charged_shipping_small_amount(self):
        """Shipping fee applies for small purchases."""
        subtotal = 50_000
        assert calculate_shipping(subtotal) == SHIPPING_FEE
    
    def test_charged_shipping_near_threshold(self):
        """Shipping fee applies just below threshold."""
        subtotal = FREE_SHIPPING_THRESHOLD - 1
        assert calculate_shipping(subtotal) == SHIPPING_FEE


class TestTotalCalculation:
    """Test total calculation."""
    
    def test_total_with_free_shipping(self):
        """Total equals subtotal when shipping is free."""
        subtotal = 600_000
        total = calculate_total(subtotal)
        assert total == subtotal
    
    def test_total_with_shipping_fee(self):
        """Total includes shipping fee when applicable."""
        subtotal = 300_000
        total = calculate_total(subtotal)
        assert total == subtotal + SHIPPING_FEE
    
    def test_total_zero_subtotal(self):
        """Total equals shipping fee when subtotal is zero."""
        subtotal = 0
        total = calculate_total(subtotal)
        assert total == SHIPPING_FEE