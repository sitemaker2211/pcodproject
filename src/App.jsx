import { useState, useEffect } from 'react'
import Welcome from './components/Welcome'
import Login from './components/Login'
import Signup from './components/Signup'
import ForgotPassword from './components/ForgotPassword'
import Navigation from './components/Navigation'
import Dashboard from './pages/Dashboard'
import BMICalculator from './pages/BMICalculator'
import CalorieCalculator from './pages/CalorieCalculator'
import PCODQuiz from './pages/PCODQuiz'
import PCODInformation from './pages/PCODInformation'
import FoodOptions from './pages/FoodOptions'
import Exercises from './pages/Exercises'
import Yoga from './pages/Yoga'
import DailyTracker from './pages/DailyTracker'
import Profile from './pages/Profile'

function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome')
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [isMobile, setIsMobile] = useState(false)

  // STORAGE STRATEGY:
  // localStorage: Only stores authToken (pcodToken) for authentication
  // Backend (MongoDB): Stores all user data (profile, tracker data, quiz results, etc.)
  // This keeps sensitive data secure and allows data access from any device

  // Check if screen is mobile/tablet
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024)
    }


    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)

    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  // Check login state on component mount
  // Only check for token in localStorage (user data is fetched from backend)
  useEffect(() => {
    const token = localStorage.getItem('pcodToken')
    if (token) {
      setCurrentScreen('dashboard')
    }
  }, [])

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [currentPage, currentScreen])

  const handleLoginClick = () => {
    // Check if user is already authenticated (only check token)
    const token = localStorage.getItem('pcodToken')
    if (token) {
      setCurrentScreen('dashboard')
    } else {
      setCurrentScreen('login')
    }
  }

  const handleSignupClick = () => {
    // Check if user is already authenticated (only check token)
    const token = localStorage.getItem('pcodToken')
    if (token) {
      setCurrentScreen('dashboard')
    } else {
      setCurrentScreen('signup')
    }
  }

  const handleBackToWelcome = () => {
    setCurrentScreen('welcome')
  }

  const handleForgotPassword = () => {
    setCurrentScreen('forgot-password')
  }

  const handleBackToLogin = () => {
    setCurrentScreen('login')
  }

  const handleLoginSuccess = () => {
    setCurrentScreen('dashboard')
  }

  const handleSignupSuccess = () => {
    setCurrentScreen('dashboard')
  }

  const handleLogout = () => {
    // Only remove token from localStorage (user data stays in backend)
    localStorage.removeItem('pcodToken')
    setCurrentScreen('welcome')
    setCurrentPage('dashboard')
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  // Render auth screens
  if (currentScreen === 'welcome') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Welcome
          onLoginClick={handleLoginClick}
          onSignupClick={handleSignupClick}
        />
      </div>
    )
  }

  if (currentScreen === 'login') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Login onBackToWelcome={handleBackToWelcome} onLoginSuccess={handleLoginSuccess} onForgotPassword={handleForgotPassword} />
      </div>
    )
  }

  if (currentScreen === 'signup') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Signup onBackToWelcome={handleBackToWelcome} onSignupSuccess={handleSignupSuccess} />
      </div>
    )
  }

  if (currentScreen === 'forgot-password') {
    return (
      <div className="min-h-screen bg-gray-50">
        <ForgotPassword onBackToLogin={handleBackToLogin} />
      </div>
    )
  }

  // Render dashboard with navigation
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onPageChange={handlePageChange} />
      case 'bmi':
        return <BMICalculator onBack={() => setCurrentPage('dashboard')} />
      case 'calorie':
        return <CalorieCalculator onBack={() => setCurrentPage('dashboard')} />
      case 'quiz':
        return <PCODQuiz onBack={() => setCurrentPage('dashboard')} />
      case 'info':
        return <PCODInformation onBack={() => setCurrentPage('dashboard')} />
      case 'food':
        return <FoodOptions onBack={() => setCurrentPage('dashboard')} />
      case 'exercises':
        return <Exercises onBack={() => setCurrentPage('dashboard')} />
      case 'yoga':
        return <Yoga onBack={() => setCurrentPage('dashboard')} />
      case 'tracker':
        return <DailyTracker onBack={() => setCurrentPage('dashboard')} />
      case 'profile':
        return <Profile onBack={() => setCurrentPage('dashboard')} />
      default:
        return <Dashboard onPageChange={handlePageChange} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onLogout={handleLogout}
      />
      <div className="lg:ml-72 h-screen overflow-y-auto p-6 lg:p-8">
        {renderPage()}
      </div>
    </div>
  )
}

export default App
