import { useEffect, useState } from 'react'
import { createTodo, deleteTodo, getTodos, updateTodo } from './api.js'
import AddTodoForm from './components/AddTodoForm.jsx'
import TodoList from './components/TodoList.jsx'

function App() {
  // "State" is data that, when it changes, makes React re-draw the page.
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // useEffect with an empty [] runs once, right after the page first appears.
  // We use it to load the todo list from Django.
  useEffect(() => {
    getTodos()
      .then((data) => setTodos(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  // Each handler below: ask Django to make the change, then update our
  // local `todos` state using what Django sent back.
  // Note: we never change the `todos` array directly. We always build a
  // new array, because that is how React notices something changed.

  async function handleAdd(text) {
    try {
      const newTodo = await createTodo(text)
      setTodos([...todos, newTodo]) // copy the old list and add one at the end
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleToggle(todo) {
    try {
      const updated = await updateTodo(todo.id, { done: !todo.done })
      // Replace the one todo that changed, keep all the others as they were.
      setTodos(todos.map((t) => (t.id === updated.id ? updated : t)))
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(todo) {
    try {
      await deleteTodo(todo.id)
      // Keep every todo except the one we deleted.
      setTodos(todos.filter((t) => t.id !== todo.id))
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="app">
      <h1>Todo List</h1>

      <AddTodoForm onAdd={handleAdd} />

      {error && <p className="error">Something went wrong: {error}</p>}

      {loading ? (
        <p>Loading…</p>
      ) : (
        <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
      )}
    </main>
  )
}

export default App
