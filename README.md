# Todo List: React + Django

A small todo list app in two parts:

- **`frontend/`** is a React app (built with [Vite](https://vite.dev)). It's the page you see in the browser.
- **`backend/`** is a Django app. It stores the todos in a database and serves them as JSON.

While you develop, these run as **two separate programs** at the same time:

```
Browser  ──►  Vite dev server (localhost:5173)  ──/api/...──►  Django (localhost:8000)  ──►  SQLite database
```

The browser only talks to Vite. Vite passes any request that starts with `/api` on to Django
(see the `proxy` setting in `frontend/vite.config.js`).

## What you need installed

- [Node.js](https://nodejs.org) (version 20 or newer) runs the React tooling.
- [pnpm](https://pnpm.io/installation) installs the JavaScript packages.
- [uv](https://docs.astral.sh/uv/getting-started/installation/) manages Python and Django for you.

## Installing dependencies

There's no separate setup step: starting the app (below) installs everything it needs.

- **Python:** the dependencies (Django and honcho) are listed in [`pyproject.toml`](pyproject.toml) in the
  top folder, and `uv.lock` records the exact versions. Every `uv run` command first makes sure
  they're installed in a `.venv/` folder in the top folder. `uv run` looks for `pyproject.toml` in the
  current folder and in every folder above it, so it finds the same environment whether you're
  in the top folder or in `backend/`.
- **JavaScript:** the dependencies (React and Vite) are listed in `frontend/package.json`, and
  `frontend/pnpm-lock.yaml` records the exact versions. `pnpm install` puts them in `frontend/node_modules/`.

## Running the app

The [`Procfile`](Procfile) lists the two programs this app needs, one per line, as `name: command`.
[Honcho](https://honcho.readthedocs.io) reads that file and starts both programs together in one terminal.

From the project's top folder (the one with the `Procfile` in it), run:

```bash
uv run honcho start
```

Honcho is listed as a development dependency in `pyproject.toml`, so `uv run` installs it automatically.
Each line of output starts with the program's name (`backend` or `frontend`) and a color,
so you can tell which server printed it. Error messages from Django show up there too.

Each line does a quick setup step before starting its server:

- The `backend` line runs `manage.py migrate`, which creates the database (`backend/db.sqlite3`) the
  first time and applies any new migrations after that.
- The `frontend` line runs `pnpm install`, which installs the JavaScript packages the first time
  and finishes almost instantly after that.

The setup steps are chained with `&&` on the same line as the server, not given lines of their own,
because honcho stops **every** program as soon as any one of them exits, and setup steps exit as soon as they're done.
`&&` also means the server only starts if the setup step worked.

Then open <http://localhost:5173> in your browser.

Press `Ctrl+C` once to stop both servers.

### Running the servers separately (without honcho)

If you'd rather see each server's output on its own, open **two** terminal windows.

**Terminal 1: Django**

```bash
cd backend
uv run python manage.py migrate          # only needed the first time, or after changing models
uv run python manage.py runserver
```

**Terminal 2: React**

```bash
cd frontend
pnpm install                             # only needed the first time, or after changing package.json
pnpm dev
```

## Optional: the Django admin site

Django has a built-in admin page where you can see and edit the database rows directly.
Create an admin account once:

```bash
cd backend
uv run python manage.py createsuperuser
```

Then, with Django running, go to <http://localhost:8000/admin/> and log in.

## The API

All of these return JSON.

| Method   | URL                | What it does                       | Body to send            |
| -------- | ------------------ | ---------------------------------- | ----------------------- |
| `GET`    | `/api/todos/`      | List every todo                    | none                    |
| `POST`   | `/api/todos/`      | Create a todo                      | `{"text": "Buy milk"}`  |
| `PATCH`  | `/api/todos/<id>/` | Change a todo's `done` or `text`   | `{"done": true}`        |
| `DELETE` | `/api/todos/<id>/` | Delete a todo                      | none                    |

You can try the `GET` one in your browser with Django running: <http://localhost:8000/api/todos/>

## Where things live

**Backend (`backend/`)**

| File                    | What it's for                                                   |
| ----------------------- | --------------------------------------------------------------- |
| `config/settings.py`    | Django settings. Our `todos` app is listed in `INSTALLED_APPS`. |
| `config/urls.py`        | Top-level URLs. Sends `/api/...` to the todos app.              |
| `todos/models.py`       | The `Todo` model, which defines the database table.             |
| `todos/urls.py`         | Maps `/api/todos/...` URLs to view functions.                   |
| `todos/views.py`        | The view functions that read and write todos and return JSON.   |
| `todos/admin.py`        | Shows `Todo` on the admin site.                                 |

**Frontend (`frontend/src/`)**

| File                         | What it's for                                                    |
| ---------------------------- | ---------------------------------------------------------------- |
| `main.jsx`                   | Starting point. Puts `<App />` on the page.                      |
| `App.jsx`                    | Holds the list of todos and handles add / toggle / delete.       |
| `api.js`                     | All the `fetch` calls to Django.                                 |
| `components/AddTodoForm.jsx` | The text box and the Add button.                                 |
| `components/TodoList.jsx`    | Draws the list.                                                  |
| `components/TodoItem.jsx`    | Draws one todo: checkbox, text and delete button.                |
| `index.css`                  | Styles.                                                          |

## Changing the database

If you add or change a field in `backend/todos/models.py`, run:

```bash
cd backend
uv run python manage.py makemigrations
uv run python manage.py migrate
```
