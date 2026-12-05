from django.contrib import admin

from .models import Todo

# Registering the model makes it show up at http://localhost:8000/admin/
admin.site.register(Todo)
