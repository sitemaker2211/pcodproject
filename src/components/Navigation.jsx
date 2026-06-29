import { useState, useEffect } from 'react'
import logo from "../assets/logo.png";

function Navigation({ currentPage, onPageChange, onLogout }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'bmi', label: 'BMI Calculator', icon: '⚖️' },
    { id: 'calorie', label: 'Calorie Calculator', icon: '🔥' },
    { id: 'quiz', label: 'Know Your Condition', icon: '❓' },
  ]

  const handleMenuClick = (pageId) => {
    onPageChange(pageId)
    setIsSidebarOpen(false)
  }

  return (
    <>
      {/* Hamburger Menu Button (visible on small screens) */}
      <button
        onClick={() => setIsSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg hover:shadow-xl transition-all"
      >
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Backdrop Overlay (visible on small screens when sidebar is open) */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen bg-white shadow-sm z-50 w-72 overflow-y-auto transition-transform duration-300 ease-in-out border-r border-gray-200 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:z-40`}
      >
        <div className="p-6">
          {/* Close Button (visible on small screens) */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden absolute top-4 right-4 p-2 bg-gray-100 rounded-lg shadow-sm hover:shadow-md transition-all"
          >
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* App Title */}
          <div className="mb-6">
            <img src={logo} alt="PCOD Logo" className="app-logo" />
            {/* <h2 className="text-4xl font-extrabold text-gray-900 uppercase tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
              PCOD
            </h2>
            <p className="text-lg font-bold text-gray-600 mt-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Wellness Tracker
            </p> */}
          </div>

          {/* Profile Icon */}
          <div className="mb-6">
            <button
              onClick={() => handleMenuClick('profile')}
              className="w-full flex items-center justify-center space-x-2 p-3 bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
            >
              <span className="text-2xl">👤</span>
              <span className="font-semibold text-gray-800">My Profile</span>
            </button>
          </div>

          <nav className="space-y-4 mb-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${
                  currentPage === item.id
                    ? 'bg-gray-100 shadow-sm ring-2 ring-gray-300'
                    : 'bg-gray-50 hover:bg-gray-100 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <span className="text-3xl">{item.icon}</span>
                  <span className="font-semibold text-gray-800">{item.label}</span>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </nav>

          {/* Logout Button */}
          <div className="mt-auto">
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-200 border border-gray-200"
            >
              <span className="text-xl">🚪</span>
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navigation
