import { useState } from 'react'

// A text box and an "Add" button.
// `onAdd` is a function passed in from App (a "prop"). We call it with the
// new todo's text, and App takes care of talking to the backend.
function AddTodoForm({ onAdd }) {
  // This is a "controlled input": React state holds what's typed in the box.
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    onAdd(text.trim())
    setText('') // clear the box
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs doing?"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" disabled={text.trim() === ''}>
        Add
      </button>
    </form>
  )
}

export default AddTodoForm
