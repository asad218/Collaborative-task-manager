import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'

const GetTasks = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true)
        const response = await axios.get("http://localhost:3000/api/tasks/get-tasks", {
          withCredentials: true
        })
        setTasks(response.data.tasks)
      } catch (err) {
        console.error(err)
        setError('Failed to fetch tasks. Make sure the backend server is running.')
      } finally {
        setLoading(false)
      }
    }
    
    fetchTasks()
  }, [])

  return (
    <div className="max-w-6xl w-full mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Your Tasks</h2>
          <p className="mt-1 text-sm text-gray-500">Collaborate and track progress in real-time</p>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 text-sm font-medium">Loading your tasks...</p>
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 border-l-4 border-red-500 rounded-r-lg text-sm text-red-700 max-w-xl mx-auto shadow-sm">
          <p className="font-semibold mb-1">Could not load tasks</p>
          <p>{error}</p>
        </div>
      ) : tasks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <div 
              key={task._id || task.id} 
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-50 text-primary border border-orange-100">
                    Task
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    {task.taskDate ? new Date(task.taskDate).toLocaleDateString() : 'No date'}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors duration-200">
                  {task.taskTitle || task.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {task.taskBody || task.body}
                </p>
              </div>
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status: Pending</span>
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300 max-w-xl mx-auto p-8 shadow-sm">
          <div className="w-16 h-16 bg-neutral-light text-primary rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-inner">
            ∅
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">No tasks available</h3>
          <p className="text-gray-500 text-sm mb-6">Start by creating your first task to see it here.</p>
        </div>
      )}
    </div>
  )
}

export default GetTasks
