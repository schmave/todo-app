// All the code that talks to the Django backend lives in this file.
// Each function sends one HTTP request and returns the JSON from Django.

// A small helper used by every function below. It sends the request,
// turns the response into JSON, and throws an error if Django said
// something went wrong (any status that isn't 2xx).
async function request(url, method = 'GET', body = undefined) {
  const options = { method, headers: {} }

  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json'
    options.body = JSON.stringify(body)
  }

  const response = await fetch(url, options)
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`)
  }
  return data
}

// GET /api/todos/  ->  [{ id, text, done }, ...]
export function getTodos() {
  return request('/api/todos/')
}

// POST /api/todos/  ->  the newly created { id, text, done }
export function createTodo(text) {
  return request('/api/todos/', 'POST', { text })
}

// PATCH /api/todos/<id>/  ->  the updated { id, text, done }
// `changes` is an object like { done: true }
export function updateTodo(id, changes) {
  return request(`/api/todos/${id}/`, 'PATCH', changes)
}

// DELETE /api/todos/<id>/
export function deleteTodo(id) {
  return request(`/api/todos/${id}/`, 'DELETE')
}
