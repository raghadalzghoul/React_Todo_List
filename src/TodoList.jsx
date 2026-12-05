import { useState } from 'react'
import TodoItem from './TodoItem.jsx'

export default function TodoList({ todos, onAdd, onToggle, onDelete }) {
  const [title, setTitle] = useState('')
  const remaining = todos.filter(todo => !todo.completed).length

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim()) return
    onAdd(title)
    setTitle('')
  }

  return (
    <section>
      <h1>Todo List</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="task-title">New task</label>
        <div className="task-entry">
          <input id="task-title" autoComplete="off" value={title}
            onChange={event => setTitle(event.target.value)} required />
          <button type="submit">Add task</button>
        </div>
      </form>
      <p role="status">{todos.length ? `${remaining} of ${todos.length} tasks remaining` : 'No tasks yet.'}</p>
      {todos.length > 0 && (
        <ul>
          {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </section>
  )
}
