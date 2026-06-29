import { useState } from 'react'
import axios from 'axios'

function Login({ onBackToWelcome, onLoginSuccess, onForgotPassword }) {
  // STORAGE STRATEGY:
  // localStorage: Only stores authToken (pcodToken) for authentication
  // Backend (MongoDB): Stores all user data (profile, tracker data, quiz results, etc.)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Email validation with valid domain extensions
    const emailRegex = /^[^\s@]+@[^\s@]+\.(com|in|org|net|edu|gov|mil|int|co|io|tech|info|biz|me|us|uk|ca|au|de|fr|es|it|jp|cn|ru|br|mx|za)$/i
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address with a valid domain (e.g., user@gmail.com)')
      return
    }

    setLoading(true)

    try {
      const response = await axios.post('https://pcodproject.onrender.com/api/users/login', formData)

      if (response.status === 200) {
        // Store only JWT token in localStorage (user data stays in backend)
        localStorage.setItem('pcodToken', response.data.token)
        onLoginSuccess()
      }
    } catch (error) {
      console.error('Login error:', error)
      if (error.response) {
        if (error.response.status === 404) {
          setError(error.response.data.message || 'User not found. Please sign up first.')
        } else if (error.response.status === 401) {
          setError(error.response.data.message || 'Invalid password')
        } else {
          setError('Server error. Please try again later.')
        }
      } else {
        setError('Server error. Please try again later.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-8">
        {/* Back Button */}
        <button
          onClick={onBackToWelcome}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-4"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        {/* Welcome Message */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Login
          </h1>
          <p className="text-gray-600 text-lg">
            Welcome back to your wellness journey.
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none transition-all duration-200 disabled:opacity-50"
                placeholder="Enter your email"
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none transition-all duration-200 disabled:opacity-50 pr-12"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gray-900 text-white font-semibold py-3 px-4 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
