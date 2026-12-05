"""
URLs for the todos API. These are all under /api/ (see config/urls.py).

    /api/todos/        -> views.todo_list    (GET = list, POST = create)
    /api/todos/5/      -> views.todo_detail  (PATCH = update, DELETE = remove)

`<int:todo_id>` captures the number from the URL and passes it to the view
as an argument called `todo_id`.
"""
from django.urls import path

from . import views

urlpatterns = [
    path('todos/', views.todo_list),
    path('todos/<int:todo_id>/', views.todo_detail),
]
