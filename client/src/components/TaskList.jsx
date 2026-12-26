import { CalendarDays, Circle, CircleCheck, Pencil, Trash2, UserRound } from 'lucide-react'

const statusStyles = {
  Todo: 'badge-todo',
  'In Progress': 'badge-progress',
  'In Review': 'badge-review',
  Completed: 'badge-completed',
}

const priorityStyles = {
  Low: 'priority-low',
  Medium: 'priority-medium',
  High: 'priority-high',
  Critical: 'priority-critical',
}

const formatDate = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

function TaskList({
  tasks,
  hasTasks,
  onClearFilters,
  onCreate,
  onEdit,
  onDelete,
  deletingId,
}) {
  if (tasks.length === 0) {
    return (
      <div className="state-panel empty-state">
        <div className="state-icon">
          {hasTasks ? <Circle size={20} /> : <CircleCheck size={20} />}
        </div>
        <h3>{hasTasks ? 'No tasks match these filters' : 'A clear path starts here'}</h3>
        <p>
          {hasTasks
            ? 'Try a different search or remove a filter to see more tasks.'
            : 'Create your first task and keep your next idea moving.'}
        </p>
        {hasTasks ? (
          <button className="button button-outline" onClick={onClearFilters}>Clear filters</button>
        ) : (
          <button className="button button-primary" onClick={onCreate}>Create your first task</button>
        )}
      </div>
    )
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className="task-card" key={task._id}>
          <div className="task-card-main">
            <div className="task-title-row">
              <h3>{task.title}</h3>
              <span className={`status-badge ${statusStyles[task.status] || ''}`}>
                <span className="badge-dot" />
                {task.status}
              </span>
            </div>
            {task.description && <p className="task-description">{task.description}</p>}
            <div className="task-meta">
              <span className={`priority-label ${priorityStyles[task.priority] || ''}`}>
                <span className="priority-dot" />
                {task.priority || 'Medium'} priority
              </span>
              {task.assignee && (
                <span className="task-detail"><UserRound size={14} />{task.assignee}</span>
              )}
              {task.dueDate && (
                <span className="task-detail"><CalendarDays size={14} />{formatDate(task.dueDate)}</span>
              )}
            </div>
          </div>
          <div className="task-actions">
            <button
              className="icon-button"
              onClick={() => onEdit(task)}
              aria-label={`Edit ${task.title}`}
              title="Edit task"
            >
              <Pencil size={16} />
            </button>
            <button
              className="icon-button icon-button-danger"
              onClick={() => onDelete(task)}
              disabled={deletingId === task._id}
              aria-label={`Delete ${task.title}`}
              title="Delete task"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}

export default TaskList
