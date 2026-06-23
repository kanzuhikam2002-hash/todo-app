'use client'

import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export default function Home() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')

  useEffect(() => {
    fetchTodos()
  }, [])

  async function fetchTodos() {
    const { data } = await supabase.from('todos').select('*')
    setTodos(data || [])
  }

  async function addTodo() {
    if (!title) return
    await supabase.from('todos').insert({ title })
    setTitle('')
    fetchTodos()
  }

  async function toggleTodo(id, is_done) {
    await supabase.from('todos').update({ is_done: !is_done }).eq('id', id)
    fetchTodos()
  }

  async function deleteTodo(id) {
    await supabase.from('todos').delete().eq('id', id)
    fetchTodos()
  }

  return (
    <main className="max-w-md mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-4">Todo App</h1>
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-1 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tambah todo..."
        />
        <button
          className="bg-blue-500 text-white px-4 rounded"
          onClick={addTodo}
        >
          Tambah
        </button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              checked={todo.is_done}
              onChange={() => toggleTodo(todo.id, todo.is_done)}
            />
            <span className={todo.is_done ? 'line-through text-gray-400' : ''}>
              {todo.title}
            </span>
            <button
              className="ml-auto text-red-500"
              onClick={() => deleteTodo(todo.id)}
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}