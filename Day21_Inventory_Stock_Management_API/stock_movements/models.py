from django.core.validators import MinValueValidator
from django.db import models
from products.models import Product


class StockMovement(models.Model):

    STOCK_IN = 'STOCK_IN'
    STOCK_OUT = 'STOCK_OUT'

    MOVEMENT_CHOICES = [
        (STOCK_IN, 'Stock In'),
        (STOCK_OUT, 'Stock Out'),
    ]

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='stock_movements'
    )

    movement_type = models.CharField(
        max_length=10,
        choices=MOVEMENT_CHOICES
    )

    quantity = models.PositiveIntegerField(
    validators=[MinValueValidator(1)]
    )
    remarks = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.product.name} - {self.movement_type}"
