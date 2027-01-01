from django.db.models.deletion import ProtectedError
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):

    if isinstance(exc, ProtectedError):
        return Response(
            {
                "success": False,
                "status": "error",
                "status_code": 400,
                "errors": {
                    "detail": "This category or supplier is being used by existing products and cannot be deleted."
                }
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    response = exception_handler(exc, context)

    if response is not None:
        response.data = {
            "success": False,
            "status": "error",
            "status_code": response.status_code,
            "errors": response.data
        }

    return response