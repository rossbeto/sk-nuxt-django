"""ASGI entry point: ``uvicorn sk_nuxt_django_api.asgi:application``."""

from django.core.asgi import get_asgi_application

from sk_nuxt_django_api.config.django import use_environment_settings

use_environment_settings()
application = get_asgi_application()
