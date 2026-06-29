import { useState, useEffect } from 'react'
import axios from 'axios'
import welcomeImg from "../assets/welcome.jpg";

function Dashboard({ onPageChange }) {
  const [userName, setUserName] = useState('')
  const [summaryData, setSummaryData] = useState({
    water: 0,
    mood: '',
    activityTime: '',
    steps: '',
    distance: ''
  })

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

  useEffect(() => {
    const token = localStorage.getItem('pcodToken')
    if (token) {
      const uid = getUserIdFromToken(token)
      if (uid) {
        // Fetch user profile from backend to get name
        loadUserProfile(uid)
        loadTodayEntry(uid)
      }
    }
  }, [])

  const loadUserProfile = async (uid) => {
    try {
      const response = await axios.get(`https://pcodproject.onrender.com/api/users/profile?userId=${uid}`)
      const user = response.data.user
      if (user) {
        setUserName(user.name || 'there')
      }
    } catch (error) {
      console.error('Error loading user profile:', error)
      setUserName('there')
    }
  }

  const loadTodayEntry = async (uid) => {
    try {
      const response = await axios.get(`https://pcodproject.onrender.com/api/entries/today?userId=${uid}`)
      const entry = response.data.entry

      if (entry) {
        setSummaryData({
          water: entry.waterIntake || 0,
          mood: entry.mood || '',
          activityTime: entry.exercise || '',
          steps: entry.steps || '',
          distance: entry.distance || ''
        })
      }
    } catch (error) {
      console.error('Error loading today\'s entry:', error)
    }
  }

  const featureCards = [
    {
      id: 'tracker',
      icon: '📝',
      title: 'Daily Tracker',
      description: 'Track your water intake, meals, exercise, and mood every day to monitor your wellness journey.',
      color: 'bg-white',
      hoverColor: 'hover:bg-gray-50',
      buttonColor: 'bg-gray-100 hover:bg-gray-200',
      buttonTextColor: 'text-gray-700',
      buttonText: "Let's Start"
    },
    {
      id: 'info',
      icon: '📚',
      title: 'PCOD Information',
      description: 'Learn about PCOD symptoms, causes, and treatment options to better understand your condition.',
      color: 'bg-white',
      hoverColor: 'hover:bg-gray-50',
      buttonColor: 'bg-gray-100 hover:bg-gray-200',
      buttonTextColor: 'text-gray-700',
      buttonText: 'Learn More'
    },
    {
      id: 'food',
      icon: '🥗',
      title: 'Food Options',
      description: 'Discover PCOD-friendly foods and nutrition tips to help manage your symptoms through diet.',
      color: 'bg-white',
      hoverColor: 'hover:bg-gray-50',
      buttonColor: 'bg-gray-100 hover:bg-gray-200',
      buttonTextColor: 'text-gray-700',
      buttonText: 'Explore'
    },
    {
      id: 'exercises',
      icon: '💪',
      title: 'Exercise & Yoga',
      description: 'Explore exercises and yoga poses specifically beneficial for managing PCOD symptoms.',
      color: 'bg-white',
      hoverColor: 'hover:bg-gray-50',
      buttonColor: 'bg-gray-100 hover:bg-gray-200',
      buttonTextColor: 'text-gray-700',
      buttonText: 'Explore'
    }
  ]

  return (
    <div>
      {/* Welcome Banner */}
      <div className="bg-white rounded-2xl p-8 mb-6 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-6">
          <img
  src={welcomeImg}
  alt="Welcome"
  className="w-20 h-20 rounded-full object-cover border-4 border-gray-100"
/>
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Welcome, {userName}! 👋</h1>
            <p className="text-xl text-gray-600">Continue your PCOD wellness journey today.</p>
          </div>
        </div>
      </div>

      {/* Motivational Quote */}
      <div className="text-center mb-8">
        <p className="text-lg text-gray-600 italic">"Take care of your body, it's the only place you have to live. 💜"</p>
      </div>

      {/* Today's Summary Card */}
      <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <span className="mr-2">📊</span>
          Today's Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
            <div className="text-2xl mb-1">💧</div>
            <p className="text-xl font-bold text-gray-900">{summaryData.water}</p>
            <p className="text-xs text-gray-600">Water</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
            <div className="text-2xl mb-1">😊</div>
            <p className="text-xl font-bold text-gray-900">{summaryData.mood || '-'}</p>
            <p className="text-xs text-gray-600">Mood</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
            <div className="text-2xl mb-1">🏃</div>
            <p className="text-xl font-bold text-gray-900">{summaryData.activityTime ? `${summaryData.activityTime}m` : '-'}</p>
            <p className="text-xs text-gray-600">Activity</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
            <div className="text-2xl mb-1">👟</div>
            <p className="text-xl font-bold text-gray-900">{summaryData.steps || '-'}</p>
            <p className="text-xs text-gray-600">Steps</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
            <div className="text-2xl mb-1">📍</div>
            <p className="text-xl font-bold text-gray-900">{summaryData.distance ? `${summaryData.distance} km` : '-'}</p>
            <p className="text-xs text-gray-600">Distance</p>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featureCards.map((card) => (
          <div key={card.id} className={`${card.color} rounded-2xl p-6 transition-all duration-300 ${card.hoverColor} shadow-sm hover:shadow-md border border-gray-100`}>
            <div className="flex items-start space-x-4 mb-4">
              <div className="text-5xl">{card.icon}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{card.description}</p>
              </div>
            </div>
            <button
              onClick={() => onPageChange(card.id)}
              className={`${card.buttonColor} ${card.buttonTextColor} font-semibold py-2 px-6 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md`}
            >
              {card.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
