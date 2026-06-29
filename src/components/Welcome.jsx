function Welcome({ onLoginClick, onSignupClick }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            PCOD Wellness Tracker
          </h1>
          <p className="text-xl text-gray-600">
            Your journey to better health starts here.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Illustration Side */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Meditation Illustration - Using CSS/SVG */}
              <svg
                className="w-64 h-64 md:w-80 md:h-80"
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Background Circle */}
                <circle cx="100" cy="100" r="90" fill="#E5E7EB" />

                {/* Person meditating */}
                <circle cx="100" cy="70" r="25" fill="#6B7280" />
                <ellipse cx="100" cy="130" rx="35" ry="25" fill="#6B7280" />

                {/* Lotus position legs */}
                <ellipse cx="70" cy="150" rx="20" ry="12" fill="#6B7280" />
                <ellipse cx="130" cy="150" rx="20" ry="12" fill="#6B7280" />

                {/* Hands in meditation pose */}
                <ellipse cx="100" cy="115" rx="12" ry="8" fill="#E5E7EB" />

                {/* Peace symbols around */}
                <circle cx="50" cy="50" r="8" fill="#9CA3AF" opacity="0.6" />
                <circle cx="150" cy="50" r="6" fill="#9CA3AF" opacity="0.6" />
                <circle cx="40" cy="100" r="5" fill="#9CA3AF" opacity="0.6" />
                <circle cx="160" cy="100" r="7" fill="#9CA3AF" opacity="0.6" />
                <circle cx="50" cy="150" r="6" fill="#9CA3AF" opacity="0.6" />
                <circle cx="150" cy="150" r="5" fill="#9CA3AF" opacity="0.6" />
              </svg>
            </div>
          </div>

          {/* Features Side */}
          <div className="space-y-6">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Track Your Cycle</h3>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Analyze & Improve</h3>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Stay Healthy</h3>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 space-y-3">
              <button
                onClick={onLoginClick}
                className="w-full bg-gray-900 text-white font-semibold py-3 px-6 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Login
              </button>
              <button
                onClick={onSignupClick}
                className="w-full bg-white text-gray-900 font-semibold py-3 px-6 rounded-lg border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200"
              >
                New here? Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Welcome
