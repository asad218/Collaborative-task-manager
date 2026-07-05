import React from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import UserRegister from './UserRegister.jsx'
import UserLogin from './UserLogin.jsx'
import TaskCreate from './TaskCreate.jsx'
import LogOut from './LogOut.jsx'
import GetTasks from './GetTasks.jsx'

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-neutral-light text-neutral-dark flex flex-col font-sans">
        {/* Navigation Bar */}
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <span className="text-2xl font-extrabold tracking-tight text-primary flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center shadow-md">✓</span>
                  TaskFlow
                </span>
              </div>
              <div className="flex items-center space-x-1 sm:space-x-4">
                <NavLink 
                  to="/get-tasks" 
                  className={({ isActive }) => 
                    `px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-primary text-white shadow-sm' 
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`
                  }
                >
                  Tasks
                </NavLink>
                <NavLink 
                  to="/create-task" 
                  className={({ isActive }) => 
                    `px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-primary text-white shadow-sm' 
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`
                  }
                >
                  Create Task
                </NavLink>
                <NavLink 
                  to="/log-in" 
                  className={({ isActive }) => 
                    `px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-primary text-white shadow-sm' 
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`
                  }
                >
                  Login
                </NavLink>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col justify-center">
          <Routes>
            <Route path="/" element={<Navigate to="/get-tasks" replace />} />
            <Route path="/register" element={<UserRegister />} />
            <Route path="/log-in" element={<UserLogin />} />
            <Route path="/create-task" element={<TaskCreate />} />
            <Route path="/log-out" element={<LogOut />} />
            <Route path="/get-tasks" element={<GetTasks />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-6 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} TaskFlow. Built beautifully with Tailwind CSS.</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
