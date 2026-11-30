"""Settings for ``local`` (a developer laptop): debug pages, plain HTTP."""

from sk_nuxt_django_api.settings.base import *  # noqa: F403 - Django settings modules layer by star import
from sk_nuxt_django_api.settings.base import APP

ALLOWED_HOSTS = APP.hosts or ["127.0.0.1", "localhost"]
