"""
The JSON API for the todo list.

Each view is a plain Python function: it receives a `request` and must
return a response. We use `JsonResponse`, which turns a Python dict or list
into JSON text and sets the right Content-Type header.
"""
import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import Todo


def todo_to_dict(todo):
    """Turn a Todo object from the database into a plain dict for JSON."""
    return {
        'id': todo.id,
        'text': todo.text,
        'done': todo.done,
    }


def read_json_body(request):
    """Parse the request body as JSON. Returns None if it isn't valid JSON."""
    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return None
    if not isinstance(data, dict):
        return None
    return data


# About @csrf_exempt:
# CSRF ("cross-site request forgery") is an attack where another website
# tricks your browser into sending a request to this site using your login
# cookies. Django blocks POST/PATCH/DELETE requests without a CSRF token to
# prevent that. We have no logins yet, so there is nothing to protect, and
# we switch the check off for these views. Once you add user accounts,
# remove @csrf_exempt and send the CSRF token from React instead.


@csrf_exempt
def todo_list(request):
    """/api/todos/  ->  GET lists all todos, POST creates a new one."""

    if request.method == 'GET':
        result = []
        for todo in Todo.objects.order_by('id'):
            result.append(todo_to_dict(todo))

        # safe=False is needed because we are returning a list, not a dict.
        return JsonResponse(result, safe=False)

    if request.method == 'POST':
        data = read_json_body(request)
        if data is None:
            return JsonResponse({'error': 'Request body must be a JSON object.'}, status=400)

        text = str(data.get('text', '')).strip()
        if not text:
            return JsonResponse({'error': 'Todo text cannot be empty.'}, status=400)

        todo = Todo.objects.create(text=text)
        return JsonResponse(todo_to_dict(todo), status=201)  # 201 = Created

    # Any other method (PUT, etc.) is not allowed here.
    return JsonResponse({'error': 'Method not allowed.'}, status=405)


@csrf_exempt
def todo_detail(request, todo_id):
    """/api/todos/<id>/  ->  PATCH updates a todo, DELETE removes it."""

    # First, find the todo. If there is no row with this id, return a 404.
    try:
        todo = Todo.objects.get(id=todo_id)
    except Todo.DoesNotExist:
        return JsonResponse({'error': 'Todo not found.'}, status=404)

    if request.method == 'PATCH':
        data = read_json_body(request)
        if data is None:
            return JsonResponse({'error': 'Request body must be a JSON object.'}, status=400)

        # Only change the fields that were sent.
        if 'text' in data:
            text = str(data['text']).strip()
            if not text:
                return JsonResponse({'error': 'Todo text cannot be empty.'}, status=400)
            todo.text = text
        if 'done' in data:
            todo.done = bool(data['done'])

        todo.save()
        return JsonResponse(todo_to_dict(todo))

    if request.method == 'DELETE':
        todo.delete()
        return JsonResponse({'deleted': todo_id})

    return JsonResponse({'error': 'Method not allowed.'}, status=405)
