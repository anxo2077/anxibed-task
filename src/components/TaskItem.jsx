function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="glass-card mb-3 task-item">
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label="mark complete"
      />
      <span className={`task-text${task.done ? ' done' : ''}`}>
        {task.text}
      </span>
      <button
        className="btn-delete"
        onClick={() => onDelete(task.id)}
        aria-label="delete task"
      >
        ×
      </button>
    </div>
  )
}

export default TaskItem
