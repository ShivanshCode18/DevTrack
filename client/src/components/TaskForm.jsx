import { useState } from 'react'
import { X } from 'lucide-react'

const statuses = ['Todo', 'In Progress', 'In Review', 'Completed']
const priorities = ['Low', 'Medium', 'High', 'Critical']

const toDateInput = (value) => {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

function TaskForm({ task, saving, onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'Todo',
    priority: task?.priority || 'Medium',
    assignee: task?.assignee || '',
    dueDate: toDateInput(task?.dueDate),
  })
  const [error, setError] = useState('')

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const payload = {
      title: form.title.trim(),
      description: form.description,
      status: form.status,
      priority: form.priority,
      assignee: form.assignee.trim(),
      dueDate: form.dueDate || null,
    }

    try {
      await onSubmit(payload)
    } catch (submitError) {
      setError(submitError.message)
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !saving) onClose()
    }}>
      <section
        className="task-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">{task ? 'UPDATE YOUR WORK' : 'ADD TO YOUR PIPELINE'}</p>
            <h2 id="task-form-title">{task ? 'Edit task' : 'Create a task'}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} disabled={saving} aria-label="Close form">
            <X size={19} />
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label className="form-field form-field-full">
            <span>Title <em>*</em></span>
            <input
              name="title"
              value={form.title}
              onChange={updateField}
              placeholder="e.g. Implement user settings"
              minLength={3}
              maxLength={100}
              required
              autoFocus
            />
          </label>

          <label className="form-field form-field-full">
            <span>Description</span>
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              placeholder="Add context or a few details..."
              maxLength={1000}
              rows={4}
            />
            <small>{form.description.length}/1000</small>
          </label>

          <label className="form-field">
            <span>Status</span>
            <select name="status" value={form.status} onChange={updateField}>
              {statuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
          <label className="form-field">
            <span>Priority</span>
            <select name="priority" value={form.priority} onChange={updateField}>
              {priorities.map((priority) => <option key={priority}>{priority}</option>)}
            </select>
          </label>
          <label className="form-field">
            <span>Assignee</span>
            <input
              name="assignee"
              value={form.assignee}
              onChange={updateField}
              placeholder="Name"
            />
          </label>
          <label className="form-field">
            <span>Due date</span>
            <input name="dueDate" type="date" value={form.dueDate} onChange={updateField} />
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="modal-actions form-field-full">
            <button className="button button-outline" type="button" onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button className="button button-primary" type="submit" disabled={saving}>
              {saving ? 'Saving...' : task ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default TaskForm
