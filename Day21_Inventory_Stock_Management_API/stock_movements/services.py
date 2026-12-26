
from django.db import transaction
from rest_framework.exceptions import ValidationError

from products.models import Product
from .models import StockMovement


@transaction.atomic
def create_stock_movement(
    *, product, movement_type, quantity, remarks=""
):
    product = Product.objects.select_for_update().get(
        pk=product.pk
    )

    if movement_type == StockMovement.STOCK_IN:
        product.quantity += quantity

    elif movement_type == StockMovement.STOCK_OUT:
        if quantity > product.quantity:
            raise ValidationError({
                "quantity": "Insufficient stock available."
            })

        product.quantity -= quantity

    else:
        raise ValidationError({
            "movement_type": "Invalid movement type."
        })

    product.save(update_fields=["quantity", "updated_at"])

    return StockMovement.objects.create(
        product=product,
        movement_type=movement_type,
        quantity=quantity,
        remarks=remarks
    )
