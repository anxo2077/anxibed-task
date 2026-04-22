import { useState } from 'react'

function TaskInput({ onAdd }) {
  const [text, setText] = useState('')

  function handleAdd() {
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className="row g-2 mb-4">
      <div className="col-12 col-md">
        <input
          type="text"
          className="input-custom w-100"
          placeholder="what needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
      <div className="col-12 col-md-auto">
        <button className="btn-purple w-100" onClick={handleAdd}>
          + Add Task
        </button>
      </div>
    </div>
  )
}

export default TaskInput
