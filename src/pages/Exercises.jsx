import { useState } from 'react'

function Exercises({ onBack }) {
  const [activeSection, setActiveSection] = useState('beginner')

  const exerciseSections = {
    beginner: {
      title: "Beginner Exercises",
      icon: "🌱",
      description: "Gentle exercises to start your fitness journey safely",
      exercises: [
        {
          name: "Brisk Spot Marching",
          duration: "1 × 15 mins",
          benefit: "Lowers glucose levels without inducing high physical stress"
        },
        {
          name: "Bodyweight Squats",
          duration: "3 × 12 reps",
          benefit: "Builds major leg muscles to utilize blood sugar efficiently"
        },
        {
          name: "Low-Impact Jumping Jacks",
          duration: "3 × 20 reps",
          benefit: "Boosts heart rate safely without spiking stress hormones"
        },
        {
          name: "Slow High Knees",
          duration: "3 × 15 reps (each side)",
          benefit: "Targets stubborn lower abdominal fat"
        },
        {
          name: "Wall Push-Ups",
          duration: "3 × 12 reps",
          benefit: "Builds lean upper body strength with zero joint impact"
        },
        {
          name: "Step Butt Kicks",
          duration: "3 × 45 seconds",
          benefit: "Improves daily cardiovascular endurance and metabolic rate"
        },
        {
          name: "Glute Bridges",
          duration: "3 × 15 reps",
          benefit: "Tones pelvic floor muscles and improves reproductive organ circulation"
        },
        {
          name: "Bird-Dog Hold",
          duration: "3 × 10 reps (each side)",
          benefit: "Stabilizes deep core muscles to improve overall body posture"
        },
        {
          name: "Dead Bug Core Press",
          duration: "3 × 12 reps",
          benefit: "Minimizes bloating and builds core strength safely"
        },
        {
          name: "Slow Knee-to-Chest Crunches",
          duration: "3 × 10 reps",
          benefit: "Massages and stimulates internal abdominal organs"
        },
        {
          name: "Superman Extensions",
          duration: "3 × 8 reps",
          benefit: "Strengthens the lower back and counters a sedentary routine"
        }
      ]
    },
    intermediate: {
      title: "Intermediate Exercises",
      icon: "💪",
      description: "Step up your intensity for better results",
      exercises: [
        {
          name: "Jump Squats",
          duration: "3 × 15 reps",
          benefit: "Builds explosive power and burns more calories"
        },
        {
          name: "Mountain Climbers",
          duration: "3 × 30 seconds",
          benefit: "Full-body cardio that targets core and legs"
        },
        {
          name: "Lunges",
          duration: "3 × 12 reps (each leg)",
          benefit: "Strengthens lower body and improves balance"
        },
        {
          name: "Plank Hold",
          duration: "3 × 45 seconds",
          benefit: "Builds core stability and endurance"
        },
        {
          name: "Burpees",
          duration: "3 × 10 reps",
          benefit: "High-intensity full-body exercise for maximum calorie burn"
        },
        {
          name: "Russian Twists",
          duration: "3 × 20 reps",
          benefit: "Targets obliques and strengthens core"
        },
        {
          name: "Side Planks",
          duration: "3 × 30 seconds (each side)",
          benefit: "Strengthens side core and improves stability"
        },
        {
          name: "Jump Rope",
          duration: "3 × 1 minute",
          benefit: "Excellent cardio that improves coordination and agility"
        }
      ]
    },
    yoga: {
      title: "Yoga for PCOD",
      icon: "🧘‍♀️",
      description: "Therapeutic poses for hormonal balance and stress relief",
      exercises: [
        {
          name: "Butterfly Pose (Baddha Konasana)",
          duration: "1 × 3 mins",
          benefit: "Stimulates the ovaries, improves blood circulation in the pelvic region"
        },
        {
          name: "Cobra Pose (Bhujangasana)",
          duration: "5 × 30 seconds",
          benefit: "Stretches abdominal organs, tones ovaries, regulates endocrine functions"
        },
        {
          name: "Cat-Cow Spinal Flow",
          duration: "3 × 1 min",
          benefit: "Massages internal organs, improves flexibility, calms nervous system"
        },
        {
          name: "Bridge Pose (Setu Bandhasana)",
          duration: "3 × 45 seconds",
          benefit: "Strengthens pelvic floor muscles, opens tight hips, tones lower abdomen"
        },
        {
          name: "Goddess Pose (Utkata Konasana)",
          duration: "3 × 30 seconds",
          benefit: "Stimulates abdominal organs, fires up leg metabolism, opens pelvic cavity"
        },
        {
          name: "Child's Pose (Balasana)",
          duration: "3 × 1 min",
          benefit: "Releases lower back tension, lowers cortisol levels, reduces stress"
        },
        {
          name: "Legs-Up-The-Wall Pose",
          duration: "1 × 8 mins",
          benefit: "Lowers adrenaline, improves blood flow, encourages hormonal balance"
        }
      ]
    }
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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Exercises & Yoga for PCOD</h1>
        <p className="text-gray-600">Stay active with PCOD-friendly exercises and yoga poses</p>
      </div>

      <div className="bg-gray-100 rounded-2xl p-6 mb-8 border border-gray-200">
        <h2 className="text-2xl font-bold mb-2 text-gray-900">Stay Active, Stay Healthy</h2>
        <p className="text-gray-600">Regular exercise and yoga help manage PCOD symptoms and improve overall health.</p>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-3 mb-8">
        {Object.keys(exerciseSections).map((key) => (
          <button
            key={key}
            onClick={() => setActiveSection(key)}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeSection === key
                ? 'bg-gray-900 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
            }`}
          >
            <span className="mr-2">{exerciseSections[key].icon}</span>
            {exerciseSections[key].title}
          </button>
        ))}
      </div>

      {/* Exercise List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        {exerciseSections[activeSection].exercises.map((exercise, index) => (
          <div key={index} className="border-b border-gray-100 last:border-b-0">
            <div className="p-5 hover:bg-gray-50 transition-colors duration-200">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{exercise.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{exercise.benefit}</p>
                </div>
                <div className="bg-gray-100 px-4 py-2 rounded-lg flex-shrink-0 border border-gray-200">
                  <span className="text-gray-900 font-semibold text-sm">{exercise.duration}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Exercise Tips */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Exercise Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">💧</span>
            <p className="text-gray-600">Stay hydrated before, during, and after exercise</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🎯</span>
            <p className="text-gray-600">Listen to your body and rest when needed</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">📈</span>
            <p className="text-gray-600">Start slowly and gradually increase intensity</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🧘</span>
            <p className="text-gray-600">Combine exercises with yoga for best results</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Exercises
