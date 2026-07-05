import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const UserLogin = () => {
  const [username, setUsername] = useState('john-doe');
  const [password, setPassword] = useState('password123');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e){
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      // Sending the request to your backend
      const response = await axios.post('http://localhost:3000/api/auth/login', {
        username: username, // Send the exact same string as username
        email: username,    // And also as the email
        password: password
      }, {
        withCredentials: true
      });

      setMessage('Login successful!');
      console.log(response.data);
    } catch (err) {
      console.error('Error:', err);
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  }

  return (
    <div className="max-w-md w-full mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transform transition-all duration-300 hover:shadow-xl">
      <div className="p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Welcome Back</h2>
          <p className="mt-2 text-sm text-gray-500">Sign in to manage your tasks</p>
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
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Username or Email</label>
            <input 
              type="text" 
              placeholder="e.g. john_doe"
              value={username}
              onChange={(e)=> setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e)=> setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3 px-4 bg-primary hover:bg-opacity-90 text-white font-bold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary cursor-pointer"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  )
}

export default UserLogin
