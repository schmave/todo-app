"""
The top-level URL list for the whole Django project.

When a request comes in, Django walks down `urlpatterns` and uses the first
entry whose path matches. `include()` hands the rest of the URL over to
another urls.py file (here, the one in our `todos` app).
"""
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('todos.urls')),
]
