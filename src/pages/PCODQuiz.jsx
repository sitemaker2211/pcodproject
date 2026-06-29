import { useState } from 'react'

function PCODQuiz({ onBack }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)

  const questions = [
    {
      question: "Do you experience irregular menstrual cycles?",
      options: ["Never", "Rarely", "Sometimes", "Often"]
    },
    {
      question: "Do you have excess hair growth on face or body?",
      options: ["No", "Minimal", "Moderate", "Severe"]
    },
    {
      question: "Do you struggle with acne or oily skin?",
      options: ["No", "Mild", "Moderate", "Severe"]
    },
    {
      question: "Have you experienced unexplained weight gain?",
      options: ["No", "Slight", "Moderate", "Significant"]
    },
    {
      question: "Do you have difficulty losing weight?",
      options: ["No", "Sometimes", "Often", "Always"]
    },
    {
      question: "Do you experience mood swings or anxiety?",
      options: ["Never", "Rarely", "Sometimes", "Often"]
    },
    {
      question: "Do you have trouble sleeping or feel fatigued?",
      options: ["No", "Sometimes", "Often", "Always"]
    },
    {
      question: "Has anyone in your family been diagnosed with PCOD?",
      options: ["No", "Not sure", "Yes - distant relative", "Yes - close relative"]
    }
  ]

  const handleAnswer = (answerIndex) => {
    const newAnswers = [...answers, answerIndex]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setQuizCompleted(true)
    }
  }

  const handleStartQuiz = () => {
    setQuizStarted(true)
  }

  const handleSubmitQuiz = () => {
    setShowResult(true)
  }

  const calculateRisk = () => {
    const totalScore = answers.reduce((sum, answer) => sum + answer, 0)
    const maxScore = questions.length * 3
    const percentage = (totalScore / maxScore) * 100

    if (percentage < 25) return { level: "Low", color: "green", advice: "Your symptoms suggest low risk. Maintain a healthy lifestyle." }
    if (percentage < 50) return { level: "Moderate", color: "yellow", advice: "Consider consulting a healthcare provider for evaluation." }
    if (percentage < 75) return { level: "High", color: "orange", advice: "Strongly recommend consulting a doctor for proper diagnosis." }
    return { level: "Very High", color: "red", advice: "Please consult a healthcare professional as soon as possible." }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
    setQuizStarted(false)
    setQuizCompleted(false)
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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">PCOD Risk Assessment Quiz</h1>
        <p className="text-gray-600">Assess your PCOD risk with this quick questionnaire</p>
      </div>

      {!quizStarted ? (
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-6">❓</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">PCOD Risk Assessment</h2>
          <p className="text-gray-600 mb-6">
            This quiz consists of {questions.length} questions about common PCOD symptoms.
            Answer honestly to get an assessment of your risk level.
          </p>
          <p className="text-sm text-gray-500 mb-8">
            Disclaimer: This quiz is for informational purposes only and is not a medical diagnosis.
            Please consult a healthcare professional for proper evaluation.
          </p>
          <button
            onClick={handleStartQuiz}
            className="bg-gray-900 text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Take Quiz
          </button>
        </div>
      ) : !showResult ? (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 max-w-2xl mx-auto">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-500">Question {currentQuestion + 1} of {questions.length}</span>
              <span className="text-sm font-medium text-gray-600">{Math.round((currentQuestion / questions.length) * 100)}% complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gray-900 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {questions[currentQuestion].question}
          </h2>

          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className="w-full text-left px-6 py-4 border border-gray-300 rounded-lg hover:border-gray-500 hover:bg-gray-50 transition-all duration-200"
              >
                {option}
              </button>
            ))}
          </div>

          {quizCompleted && (
            <div className="mt-6 text-center">
              <button
                onClick={handleSubmitQuiz}
                className="bg-gray-900 text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Submit Quiz
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Assessment Results</h2>
          <div className={`text-4xl font-bold mb-4 text-${calculateRisk().color}-600`}>
            {calculateRisk().level} Risk
          </div>
          <p className="text-gray-600 mb-6">{calculateRisk().advice}</p>
          <p className="text-sm text-gray-500 mb-6">
            Disclaimer: This quiz is for informational purposes only and is not a medical diagnosis. Please consult a healthcare professional for proper evaluation.
          </p>
          <button
            onClick={resetQuiz}
            className="bg-gray-900 text-white font-semibold py-3 px-6 rounded-lg hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Retake Quiz
          </button>
        </div>
      )}
    </div>
  )
}

export default PCODQuiz
