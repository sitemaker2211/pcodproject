import { useState } from 'react'

function CalorieCalculator({ onBack }) {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('female')
  const [activity, setActivity] = useState('moderate')
  const [calories, setCalories] = useState(null)

  const calculateCalories = (e) => {
    e.preventDefault()
    let bmr
    
    if (gender === 'female') {
      bmr = 655 + (9.6 * weight) + (1.8 * height) - (4.7 * age)
    } else {
      bmr = 66 + (13.7 * weight) + (5 * height) - (6.8 * age)
    }

    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryactive: 1.9
    }

    setCalories(Math.round(bmr * activityMultipliers[activity]))
  }

  const handleReset = () => {
    setWeight('')
    setHeight('')
    setAge('')
    setGender('female')
    setActivity('moderate')
    setCalories(null)
  }

  const getCalorieResults = () => {
    if (!calories) return []
    
    const minCalories = gender === 'female' ? 1200 : 1500
    const weightLossCalories = Math.max(minCalories, calories - 500)
    const weightGainCalories = calories + 500
    
    const results = [
      {
        goal: 'Maintain Weight',
        calories: calories,
        note: 'No calorie deficit or surplus needed',
        color: 'bg-green-50 border-green-200'
      },
      {
        goal: 'Weight Loss',
        calories: weightLossCalories,
        note: '500 calorie deficit for gradual, healthy weight loss',
        color: 'bg-blue-50 border-blue-200'
      },
      {
        goal: 'Weight Gain',
        calories: weightGainCalories,
        note: '500 calorie surplus for healthy weight gain',
        color: 'bg-purple-50 border-purple-200'
      }
    ]
    
    return results
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Improved Header */}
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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Calorie Calculator</h1>
        <p className="text-gray-600">Calculate your daily calorie needs based on your personal details</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Enter Your Details</h2>
          <form onSubmit={calculateCalories} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none"
                placeholder="Enter your weight"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
              <input
                id="height"
                name="height"
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none"
                placeholder="Enter your height"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
              <input
                type="number"
                id = "age"
                name = "age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none"
                placeholder="Enter your age"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none"
              >
                <option value="sedentary">Sedentary (little or no exercise)</option>
                <option value="light">Light (1-3 days/week)</option>
                <option value="moderate">Moderate (3-5 days/week)</option>
                <option value="active">Active (6-7 days/week)</option>
                <option value="veryactive">Very Active (hard exercise daily)</option>
              </select>
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="flex-1 bg-gray-900 text-white font-semibold py-3 px-4 rounded-lg hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Calculate Calories
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 px-4 rounded-lg hover:bg-gray-200 transition-all duration-200 border border-gray-200"
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {calories && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Results</h2>
              
              {/* Results Table */}
              <div className="space-y-4">
                {getCalorieResults().map((result, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border-2 ${result.color}`}
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">{result.goal}</h3>
                    <div className="flex items-baseline mb-2">
                      <span className="text-3xl font-bold text-gray-900">{result.calories}</span>
                      <span className="ml-2 text-gray-600">calories/day</span>
                    </div>
                    <p className="text-sm text-gray-600">{result.note}</p>
                  </div>
                ))}
              </div>

              {/* Warning */}
              <div className="mt-6 p-4 bg-orange-50 rounded-xl border border-orange-200">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">⚠️</span>
                  <div>
                    <p className="font-semibold text-orange-800 mb-1">Important Note</p>
                    <p className="text-sm text-orange-700">
                      Daily calorie intake should not be less than 1,200 calories for women and 1,500 calories for men. 
                      Always consult a healthcare professional before making significant changes to your diet.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-3">💡 Tips for Healthy Weight Management</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-gray-400 mr-2">•</span>
                  Aim for gradual weight loss (0.5-1 kg per week) for sustainable results
                </li>
                <li className="flex items-start">
                  <span className="text-gray-400 mr-2">•</span>
                  Combine calorie control with regular exercise for best results
                </li>
                <li className="flex items-start">
                  <span className="text-gray-400 mr-2">•</span>
                  Focus on nutrient-dense foods to stay satisfied while reducing calories
                </li>
                <li className="flex items-start">
                  <span className="text-gray-400 mr-2">•</span>
                  Consult a healthcare professional before starting any extreme diet plan
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CalorieCalculator
