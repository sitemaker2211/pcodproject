import { useState, useEffect } from 'react'

function BMICalculator({ onBack }) {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [weightUnit, setWeightUnit] = useState('kg')
  const [heightUnit, setHeightUnit] = useState('cm')
  const [bmi, setBMI] = useState(null)
  const [category, setCategory] = useState('')
  const [healthyWeightRange, setHealthyWeightRange] = useState(null)

  const convertToMetric = () => {
    let weightInKg = weight
    let heightInCm = height

    if (weightUnit === 'lbs') {
      weightInKg = (weight / 2.20462).toFixed(1)
    }

    if (heightUnit === 'ft') {
      const [feet, inches] = height.split('-').map(Number)
      heightInCm = ((feet * 12) + inches) * 2.54
    }

    return { weightInKg: parseFloat(weightInKg), heightInCm: parseFloat(heightInCm) }
  }

  const calculateBMI = (e) => {
    e.preventDefault()
    const { weightInKg, heightInCm } = convertToMetric()
    const heightInMeters = heightInCm / 100
    const bmiValue = (weightInKg / (heightInMeters * heightInMeters)).toFixed(1)
    setBMI(bmiValue)

    if (bmiValue < 18.5) setCategory('Underweight')
    else if (bmiValue < 25) setCategory('Normal')
    else if (bmiValue < 30) setCategory('Overweight')
    else setCategory('Obese')

    // Calculate healthy weight range
    const minHealthyWeight = (18.5 * heightInMeters * heightInMeters).toFixed(1)
    const maxHealthyWeight = (24.9 * heightInMeters * heightInMeters).toFixed(1)
    setHealthyWeightRange({ min: minHealthyWeight, max: maxHealthyWeight })
  }

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'Underweight': return 'text-blue-600 bg-blue-50'
      case 'Normal': return 'text-green-600 bg-green-50'
      case 'Overweight': return 'text-yellow-600 bg-yellow-50'
      case 'Obese': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const handleReset = () => {
    setWeight('')
    setHeight('')
    setBMI(null)
    setCategory('')
    setHealthyWeightRange(null)
    setWeightUnit('kg')
    setHeightUnit('cm')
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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">BMI Calculator</h1>
        <p className="text-gray-600">Calculate your Body Mass Index and healthy weight range</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Enter Your Details</h2>
          <form onSubmit={calculateBMI} className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Height
                </label>
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={() => { setHeightUnit('cm'); setHeight('') }}
                    className={`px-3 py-1 rounded text-sm ${heightUnit === 'cm' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'}`}
                  >
                    cm
                  </button>
                  <button
                    type="button"
                    onClick={() => { setHeightUnit('ft'); setHeight('') }}
                    className={`px-3 py-1 rounded text-sm ${heightUnit === 'ft' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'}`}
                  >
                    ft/in
                  </button>
                </div>
              </div>
              {heightUnit === 'cm' ? (
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none"
                  placeholder="Enter your height in cm"
                />
              ) : (
                <input
                  type="text"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none"
                  placeholder="e.g., 5-6 (5 feet 6 inches)"
                />
              )}
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Weight
                </label>
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={() => { setWeightUnit('kg'); setWeight('') }}
                    className={`px-3 py-1 rounded text-sm ${weightUnit === 'kg' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'}`}
                  >
                    kg
                  </button>
                  <button
                    type="button"
                    onClick={() => { setWeightUnit('lbs'); setWeight('') }}
                    className={`px-3 py-1 rounded text-sm ${weightUnit === 'lbs' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'}`}
                  >
                    lbs
                  </button>
                </div>
              </div>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none"
                placeholder={`Enter your weight in ${weightUnit}`}
              />
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="flex-1 bg-gray-900 text-white font-semibold py-3 px-4 rounded-lg hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Calculate BMI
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

        {/* Result */}
        {bmi ? (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Your Result</h2>
            <div className="text-center">
              <div className="mb-6">
                <p className="text-gray-500 text-sm mb-2">Your BMI</p>
                <div className="text-7xl font-bold text-gray-900 mb-2">{bmi}</div>
              </div>

              <div className={`inline-block px-6 py-3 rounded-full ${getCategoryColor(category)} mb-6`}>
                <span className="text-2xl font-bold">{category}</span>
              </div>

              {healthyWeightRange && (
                <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100">
                  <p className="text-gray-900 font-semibold mb-1">Healthy Weight Range</p>
                  <p className="text-gray-700 text-lg">
                    {healthyWeightRange.min} - {healthyWeightRange.max} kg
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    ({(healthyWeightRange.min * 2.20462).toFixed(1)} - {(healthyWeightRange.max * 2.20462).toFixed(1)} lbs)
                  </p>
                </div>
              )}

              <div className="bg-gray-50 rounded-xl p-6 mt-6 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">BMI Categories</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Underweight</span>
                    <span className="text-blue-600 font-medium">&lt; 18.5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Normal</span>
                    <span className="text-green-600 font-medium">18.5 - 24.9</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Overweight</span>
                    <span className="text-yellow-600 font-medium">25 - 29.9</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Obese</span>
                    <span className="text-red-600 font-medium">&gt; 30</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">⚖️</div>
              <p className="text-gray-500">Enter your height and weight to calculate your BMI</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BMICalculator
