import TodoItem from './TodoItem.jsx'

// Shows every todo, or a friendly message if there are none.
function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return <p className="empty">Nothing to do yet. Add something above!</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        // When drawing a list, React needs a unique `key` for each item
        // so it can tell them apart. The database id is perfect for that.
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}

export default TodoList
