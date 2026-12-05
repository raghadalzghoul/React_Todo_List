export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li>
      <label className="task">
        <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
        <span className={todo.completed ? 'completed' : undefined}>{todo.title}</span>
      </label>
      <button className="delete" type="button" onClick={() => onDelete(todo.id)}
        aria-label={`Delete ${todo.title}`}>Delete</button>
    </li>
  )
}
