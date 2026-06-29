import { useState, useEffect } from 'react'
import axios from 'axios'

function Profile({ onBack }) {
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    gender: '',
    email: '',
    height: '',
    weight: ''
  })

  const [isEditing, setIsEditing] = useState(false)
  const [hasProfile, setHasProfile] = useState(false)
  const [userId, setUserId] = useState(null)

  // STORAGE STRATEGY:
  // localStorage: Only stores authToken (pcodToken) for authentication
  // Backend (MongoDB): Stores all user data (profile, tracker data, quiz results, etc.)

  // Helper function to decode JWT token and get userId
  const getUserIdFromToken = (token) => {
    try {
      // JWT token has 3 parts: header.payload.signature
      const payload = token.split('.')[1]
      // Decode base64 payload
      const decoded = JSON.parse(atob(payload))
      return decoded.userId
    } catch (error) {
      console.error('Error decoding token:', error)
      return null
    }
  }

  // Load user ID from JWT token and profile from MongoDB on component mount
  useEffect(() => {
    const token = localStorage.getItem('pcodToken')
    if (token) {
      const uid = getUserIdFromToken(token)
      if (uid) {
        setUserId(uid)
        loadProfile(uid)
      }
    }
  }, [])

  const loadProfile = async (uid) => {
    try {
      const response = await axios.get(`https://pcodproject.onrender.com/api/users/profile?userId=${uid}`)
      const user = response.data.user

      if (user) {
        setProfile({
          name: user.name || '',
          age: user.age || '',
          gender: user.gender || '',
          email: user.email || '',
          height: user.height || '',
          weight: user.weight || ''
        })
        setHasProfile(true)
        setIsEditing(false)
      } else {
        setHasProfile(false)
        setIsEditing(true)
      }
    } catch (error) {
      console.error('Error loading profile:', error)
      setHasProfile(false)
      setIsEditing(true)
    }
  }

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = async () => {
    try {
      await axios.put('https://pcodproject.onrender.com/api/users/profile', {
        userId,
        name: profile.name,
        age: profile.age ? parseInt(profile.age) : null,
        gender: profile.gender,
        height: profile.height ? parseFloat(profile.height) : null,
        weight: profile.weight ? parseFloat(profile.weight) : null
      })

      // Profile is saved in backend, no need to update localStorage
      setHasProfile(true)
      setIsEditing(false)
    } catch (error) {
      console.error('Error saving profile:', error)
    }
  }

  const handleEdit = () => {
    setIsEditing(true)
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-700 hover:text-gray-900 transition-colors mb-4 font-semibold text-lg"
        >
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </button>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">My Profile</h1>
        <p className="text-gray-600">Manage your personal information</p>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl border border-gray-200">
              👤
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              {hasProfile && !isEditing ? profile.name : 'Create Your Profile'}
            </h2>
            <p className="text-gray-500 mt-1">
              {hasProfile && !isEditing ? 'Profile saved successfully' : 'Tell us about yourself'}
            </p>
          </div>

          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">
              {hasProfile && !isEditing ? 'Your Information' : 'Personal Information'}
            </h3>
            {hasProfile && !isEditing ? (
              <button
                onClick={handleEdit}
                className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                Edit
              </button>
            ) : (
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                Save
              </button>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                disabled
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                placeholder="your@email.com"
              />
              <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-600"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
              <input
                type="number"
                name="age"
                value={profile.age}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-600"
                placeholder="Enter your age"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              <select
                name="gender"
                value={profile.gender}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-600"
              >
                <option value="">Select your gender</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
              <input
                type="number"
                name="height"
                value={profile.height}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-600"
                placeholder="Enter your height in cm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
              <input
                type="number"
                name="weight"
                value={profile.weight}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-600"
                placeholder="Enter your weight in kg"
              />
            </div>
          </div>

          {hasProfile && !isEditing && (
            <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <p className="text-gray-700 text-sm">
                ✓ Your profile is saved. You can edit it anytime by clicking the Edit button.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile
