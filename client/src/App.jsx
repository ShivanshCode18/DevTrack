import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  ClipboardList,
  Clock3,
  ListFilter,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import { createTask, deleteTask, getTasks, updateTask } from './services/taskApi.js'
import './App.css'

const statuses = ['Todo', 'In Progress', 'In Review', 'Completed']
const priorities = ['Low', 'Medium', 'High', 'Critical']

const statCards = [
  { label: 'All tasks', value: 'all', icon: ClipboardList, tone: 'violet' },
  { label: 'To do', value: 'Todo', icon: CircleDashed, tone: 'slate' },
  { label: 'In progress', value: 'In Progress', icon: Clock3, tone: 'blue' },
  { label: 'In review', value: 'In Review', icon: ListFilter, tone: 'amber' },
  { label: 'Completed', value: 'Completed', icon: CheckCircle2, tone: 'green' },
]

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')
  const [editingTask, setEditingTask] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState('')
  const searchInput = useRef(null)

  const loadTasks = async () => {
    setLoading(true)
    setLoadError('')
    try {
      setTasks(await getTasks())
    } catch (error) {
      setLoadError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    getTasks()
      .then((data) => {
        if (active) setTasks(data)
      })
      .catch((error) => {
        if (active) setLoadError(error.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const focusSearch = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInput.current?.focus()
      }
    }

    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  const filteredTasks = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return tasks.filter((task) => {
      const matchesStatus = !statusFilter || task.status === statusFilter
      const matchesPriority = !priorityFilter || task.priority === priorityFilter
      const matchesSearch =
        !normalizedSearch ||
        `${task.title} ${task.description || ''}`.toLowerCase().includes(normalizedSearch)

      return matchesStatus && matchesPriority && matchesSearch
    })
  }, [tasks, search, statusFilter, priorityFilter])

  const openCreateForm = () => {
    setEditingTask(null)
    setFormOpen(true)
  }

  const openEditForm = (task) => {
    setEditingTask(task)
    setFormOpen(true)
  }

  const closeForm = () => {
    if (saving) return
    setFormOpen(false)
    setEditingTask(null)
  }

  const handleSave = async (taskData) => {
    setSaving(true)
    try {
      if (editingTask) {
        const updatedTask = await updateTask(editingTask._id, taskData)
        setTasks((currentTasks) =>
          currentTasks.map((task) => (task._id === updatedTask._id ? updatedTask : task)),
        )
      } else {
        const newTask = await createTask(taskData)
        setTasks((currentTasks) => [newTask, ...currentTasks])
      }
      setFormOpen(false)
      setEditingTask(null)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return

    setActionError('')
    setDeletingId(task._id)
    try {
      await deleteTask(task._id)
      setTasks((currentTasks) => currentTasks.filter((item) => item._id !== task._id))
    } catch (error) {
      setActionError(error.message)
    } finally {
      setDeletingId('')
    }
  }

  const clearFilters = () => {
    setSearch('')
    setStatusFilter('')
    setPriorityFilter('')
  }

  const stats = useMemo(
    () =>
      Object.fromEntries([
        ['all', tasks.length],
        ...statuses.map((status) => [status, tasks.filter((task) => task.status === status).length]),
      ]),
    [tasks],
  )

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="DevTrack dashboard">
          <span className="brand-mark"><Sparkles size={19} /></span>
          <span>devtrack<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-right">
          <span className="workspace-label"><span className="status-dot" /> Personal workspace</span>
          <button className="button button-primary topbar-add" onClick={openCreateForm}>
            <Plus size={17} />
            <span>New task</span>
          </button>
        </div>
      </header>

      <div className="dashboard">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>Task overview</h1>
            <p className="welcome-copy">Keep your projects moving, one task at a time.</p>
          </div>
          <button className="button button-primary welcome-add" onClick={openCreateForm}>
            <Plus size={17} />
            Create task
          </button>
        </section>

        <section className="stats-grid" aria-label="Task statistics">
          {statCards.map(({ label, value, icon: Icon, tone }) => (
            <article className={`stat-card stat-${tone}`} key={value}>
              <div className="stat-top">
                <span>{label}</span>
                <span className="stat-icon"><Icon size={17} /></span>
              </div>
              <strong>{stats[value]}</strong>
            </article>
          ))}
        </section>

        <section className="tasks-section" aria-labelledby="tasks-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR PIPELINE</p>
              <h2 id="tasks-heading">Tasks <span className="result-count">{filteredTasks.length}</span></h2>
            </div>
            <button className="button button-outline section-add" onClick={openCreateForm}>
              <Plus size={16} />
              Add task
            </button>
          </div>

          <div className="filters-bar">
            <label className="search-field">
              <Search size={17} aria-hidden="true" />
              <span className="sr-only">Search tasks</span>
              <input
                ref={searchInput}
                type="search"
                placeholder="Search tasks..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <kbd>⌘ K</kbd>
            </label>
            <label className="select-field">
              <span className="sr-only">Filter by status</span>
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                <option value="">All statuses</option>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
            <label className="select-field">
              <span className="sr-only">Filter by priority</span>
              <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
                <option value="">All priorities</option>
                {priorities.map((priority) => <option key={priority}>{priority}</option>)}
              </select>
            </label>
          </div>

          {actionError && (
            <div className="notice notice-error" role="alert">
              <span>{actionError}</span>
              <button onClick={() => setActionError('')} aria-label="Dismiss error">×</button>
            </div>
          )}

          {loading ? (
            <div className="state-panel" role="status">
              <span className="spinner" />
              <p>Loading your tasks...</p>
            </div>
          ) : loadError ? (
            <div className="state-panel state-error" role="alert">
              <div className="state-icon"><ArrowUpRight size={20} /></div>
              <h3>We couldn’t load your tasks</h3>
              <p>{loadError}</p>
              <button className="button button-outline" onClick={loadTasks}>Try again</button>
            </div>
          ) : (
            <TaskList
              tasks={filteredTasks}
              hasTasks={tasks.length > 0}
              onClearFilters={clearFilters}
              onCreate={openCreateForm}
              onEdit={openEditForm}
              onDelete={handleDelete}
              deletingId={deletingId}
            />
          )}
        </section>
      </div>

      {formOpen && (
        <TaskForm
          task={editingTask}
          saving={saving}
          onClose={closeForm}
          onSubmit={handleSave}
        />
      )}
    </main>
  )
}

export default App
