from django.apps import AppConfig


class NotesConfig(AppConfig):
    name = "sk_nuxt_django_api.notes"
    label = "notes"

    def ready(self) -> None:
        from .jobs import register_kinds  # noqa: PLC0415 - models must be loaded first

        register_kinds()
