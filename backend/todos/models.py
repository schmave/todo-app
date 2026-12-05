from django.db import models


class Todo(models.Model):
    """One item on the todo list.

    Each class attribute below becomes a column in the database table.
    Django also adds an `id` column automatically (1, 2, 3, ...).

    After changing this class, run:
        uv run python manage.py makemigrations
        uv run python manage.py migrate
    """

    text = models.CharField(max_length=200)
    done = models.BooleanField(default=False)

    def __str__(self):
        # This is what the admin site shows for each row.
        return self.text
