// One row in the list: a checkbox, the text, and a delete button.
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <label>
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo)} />
        <span className={todo.done ? 'done' : ''}>{todo.text}</span>
      </label>
      <button className="delete" onClick={() => onDelete(todo)} aria-label={`Delete ${todo.text}`}>
        ✕
      </button>
    </li>
  )
}

export default TodoItem
