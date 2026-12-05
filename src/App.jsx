import { useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router'
import TodoList from './TodoList.jsx'

function Home() {
  return (
    <section>
      <h1>Make a plan for today</h1>
      <p>Add tasks to your list and check them off as you go.</p>
      <Link className="button" to="/todos">Open todo list</Link>
    </section>
  )
}

export default function App() {
  const [todos, setTodos] = useState([])

  function addTodo(title) {
    const text = title.trim()
    if (!text) return
    const todo = { id: crypto.randomUUID(), title: text, completed: false }
    setTodos(items => [...items, todo])
  }

  function toggleTodo(id) {
    setTodos(items => items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ))
  }

  function deleteTodo(id) {
    setTodos(items => items.filter(item => item.id !== id))
  }

  return (
    <BrowserRouter>
      <header>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/todos">Todo List</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todos" element={
            <TodoList todos={todos} onAdd={addTodo} onToggle={toggleTodo} onDelete={deleteTodo} />
          } />
          <Route path="*" element={<section><h1>Page not found</h1><Link to="/">Back to home</Link></section>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
