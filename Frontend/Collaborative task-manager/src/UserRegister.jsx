import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const UserRegister = () => {
  const [username, setUsername] = useState('john-doe');
  const [password, setPassword] = useState('01234');
  const [email, setEmail] = useState('test@test.com');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [role, setRole] = useState('');

  async function handleSubmit(e){
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const response = await axios.post('http://localhost:3000/api/auth/register', {
        username: username,
        email: email,
        password: password,
        post: role
      });
      console.log('Success:', response.data);
      setMessage('Registration successful! You can now log in.');
    } catch (err) {
      console.error('Error:', err);
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  }  

  return (
    <div className="max-w-md w-full mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transform transition-all duration-300 hover:shadow-xl">
      <div className="p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Create Account</h2>
          <p className="mt-2 text-sm text-gray-500">Join TaskFlow and stay organized</p>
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
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Username</label>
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
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Email Address</label>
            <input 
              type="email"
              placeholder="e.g. john@example.com"
              value={email}
              onChange={(e)=> setEmail(e.target.value)}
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

          <div>
            <label htmlFor="role-select" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Who are you?</label>
            <select 
              id="role-select" 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 bg-white text-gray-700"
              required
            >
              <option value="" disabled>-- Choose an option --</option>
              <option value="employee">Employee</option>
              <option value="Manager">Manager</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="w-full py-3 px-4 bg-primary hover:bg-opacity-90 text-white font-bold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary cursor-pointer"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  )
}

export default UserRegister
