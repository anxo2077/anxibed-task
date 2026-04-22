import { useState } from 'react'
import TaskInput from '../components/TaskInput'
import TaskList from '../components/TaskList'

function Home() {
  const [tasks, setTasks] = useState([])

  function addTask(text) {
    setTasks([...tasks, { id: Date.now(), text, done: false }])
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const remaining = tasks.filter((t) => !t.done).length
  const completed = tasks.filter((t) => t.done).length

  return (
    <div className="container py-5" style={{ maxWidth: '680px' }}>
      <span className="label-tag">my tasks</span>
      <h1 className="page-title mb-1">My Task List</h1>
      <p className="page-subtitle mb-4">add, complete, and manage your tasks</p>

      <TaskInput onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />

      {tasks.length > 0 && (
        <p className="task-counter">
          tasks remaining: {remaining} · completed: {completed}
        </p>
      )}
    </div>
  )
}

export default Home
