"""Settings for ``ci``."""

from sk_nuxt_django_api.settings.deployed import *  # noqa: F403

SECURE_HSTS_SECONDS = 3600
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = False
