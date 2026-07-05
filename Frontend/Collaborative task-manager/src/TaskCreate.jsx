import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const TaskCreate = () => {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskBody, setTaskBody] = useState('');
  const [taskDate, setTaskDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e){
    e.preventDefault();
    setMessage('');
    setError('');

    console.log(taskTitle, taskBody, taskDate);
    try {
      const response = await axios.post('http://localhost:3000/api/tasks/create-post', { 
        title: taskTitle, 
        body: taskBody, 
        date: taskDate 
      }, {
        withCredentials: true
      });
      console.log('Success:', response.data);
      setMessage('Task created successfully!');
      // Reset form
      setTaskTitle('');
      setTaskBody('');
      setTaskDate('');
    } catch (err) {
      console.error('Error:', err);
      setError(err.response?.data?.message || 'Failed to create task. Please try again.');
    }
  }

  return (
    <div className="max-w-xl w-full mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transform transition-all duration-300 hover:shadow-xl">
      <div className="p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Create New Task</h2>
          <p className="mt-2 text-sm text-gray-500">Plan out your next milestone</p>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg text-sm text-green-700 animate-fade-in">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg text-sm text-red-700 animate-fade-in">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Task Title</label>
            <input 
              type="text" 
              placeholder="e.g. Design UI Mockups"
              value={taskTitle}
              onChange={(e)=>setTaskTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Task Description</label>
            <textarea 
              placeholder="Details about this task..."
              value={taskBody}
              onChange={(e)=>setTaskBody(e.target.value)}
              rows="4"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 resize-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Due Date</label>
            <input 
              type="date" 
              value={taskDate}
              onChange={(e)=>setTaskDate(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-gray-700"
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3 px-4 bg-primary hover:bg-opacity-90 text-white font-bold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary cursor-pointer"
          >
            Create Task
          </button>
        </form>
      </div>
    </div>
  )
}

export default TaskCreate
