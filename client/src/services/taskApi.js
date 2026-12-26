import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

const unwrap = async (request) => {
  try {
    const response = await request
    return response.data.data
  } catch (error) {
    throw new Error(
      error.response?.data?.message || error.message || 'Unable to complete the task request.',
    )
  }
}

export const getTasks = () => unwrap(api.get('/tasks'))
export const createTask = (task) => unwrap(api.post('/tasks', task))
export const updateTask = (id, task) => unwrap(api.put(`/tasks/${id}`, task))
export const deleteTask = (id) => unwrap(api.delete(`/tasks/${id}`))
