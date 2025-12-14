from rest_framework.views import exception_handler
import logging

logger = logging.getLogger(__name__)

def custom_exception_handler(exc, context):
    # Call REST framework's default exception handler first
    response = exception_handler(exc, context)

    # Log the error for debugging in production
    logger.error(f"Error: {exc} | Context: {context.get('view')}")

    if response is not None:
        # Standardize error structure
        response.data['status_code'] = response.status_code

    return response