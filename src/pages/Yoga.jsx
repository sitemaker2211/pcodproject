function Yoga({ onBack }) {
  const yogaPoses = [
    {
      name: "Butterfly Pose (Baddha Konasana)",
      icon: "🦋",
      benefit: "Stimulates ovaries and reproductive organs",
      difficulty: "Easy",
      duration: "2-3 mins"
    },
    {
      name: "Cobra Pose (Bhujangasana)",
      icon: "🐍",
      benefit: "Stimulates abdominal organs and reduces stress",
      difficulty: "Easy",
      duration: "30-60 secs"
    },
    {
      name: "Bow Pose (Dhanurasana)",
      icon: "🏹",
      benefit: "Massages abdominal organs and improves digestion",
      difficulty: "Medium",
      duration: "30-60 secs"
    },
    {
      name: "Bridge Pose (Setu Bandhasana)",
      icon: "🌉",
      benefit: "Stimulates thyroid glands and reduces anxiety",
      difficulty: "Easy",
      duration: "30-60 secs"
    },
    {
      name: "Cat-Cow Pose (Marjaryasana-Bitilasana)",
      icon: "🐱",
      benefit: "Improves spine flexibility and reduces stress",
      difficulty: "Easy",
      duration: "1-2 mins"
    },
    {
      name: "Sun Salutation (Surya Namaskar)",
      icon: "☀️",
      benefit: "Full body workout and hormonal balance",
      difficulty: "Medium",
      duration: "10-15 mins"
    },
    {
      name: "Legs Up the Wall (Viparita Karani)",
      icon: "🦵",
      benefit: "Reduces stress and improves circulation",
      difficulty: "Easy",
      duration: "5-10 mins"
    },
    {
      name: "Corpse Pose (Savasana)",
      icon: "🧘",
      benefit: "Deep relaxation and stress relief",
      difficulty: "Easy",
      duration: "5-10 mins"
    }
  ]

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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Yoga for PCOD</h1>
        <p className="text-gray-600">Find balance with PCOD-friendly yoga poses</p>
      </div>

      <div className="bg-gray-100 rounded-2xl p-6 mb-8 border border-gray-200">
        <h2 className="text-2xl font-bold mb-2 text-gray-900">Find Your Balance</h2>
        <p className="text-gray-600">Yoga helps manage PCOD by reducing stress and balancing hormones.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {yogaPoses.map((pose, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="text-4xl mb-4">{pose.icon}</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{pose.name}</h3>
            <p className="text-gray-600 text-sm mb-3">{pose.benefit}</p>
            <div className="flex justify-between text-xs">
              <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded border border-gray-200">
                {pose.difficulty}
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded border border-gray-200">
                {pose.duration}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Yoga Practice Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🧘</span>
            <p className="text-gray-600">Practice on an empty stomach or 2-3 hours after meals</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">👕</span>
            <p className="text-gray-600">Wear comfortable, breathable clothing</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🧘</span>
            <p className="text-gray-600">Focus on breathing throughout each pose</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🎯</span>
            <p className="text-gray-600">Don't push beyond your comfort level</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">⏰</span>
            <p className="text-gray-600">Consistency is more important than duration</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🩺</span>
            <p className="text-gray-600">Consult a doctor if you have any health concerns</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Yoga
