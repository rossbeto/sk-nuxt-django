"""The Celery application (job_executor=celery): ``celery -A sk_nuxt_django_api worker``."""

from celery import Celery

from sk_nuxt_django_api.config.django import use_environment_settings

use_environment_settings()
app = Celery("sk_nuxt_django_api")
app.config_from_object("django.conf:settings", namespace="CELERY")
app.autodiscover_tasks(["sk_nuxt_django_api.jobs"])
