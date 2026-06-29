import { useState, useEffect } from 'react'
import axios from 'axios'

function DailyTracker({ onBack }) {
  const [water, setWater] = useState(0)
  const [didExercise, setDidExercise] = useState(false)
  const [didYoga, setDidYoga] = useState(false)
  const [activityTime, setActivityTime] = useState('')
  const [steps, setSteps] = useState('')
  const [distance, setDistance] = useState('')
  const [mood, setMood] = useState('')
  const [history, setHistory] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({})
  const [userId, setUserId] = useState(null)
  const [todayEntryId, setTodayEntryId] = useState(null)
  const [error, setError] = useState('')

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

  // Load user ID from JWT token and today's entry on component mount
  useEffect(() => {
    const token = localStorage.getItem('pcodToken')
    if (token) {
      const uid = getUserIdFromToken(token)
      if (uid) {
        setUserId(uid)
        loadTodayEntry(uid)
        loadEntries(uid)
      }
    }
  }, [])

  const loadTodayEntry = async (uid) => {
    try {
      const response = await axios.get(`https://pcodproject.onrender.com/api/entries/today?userId=${uid}`)
      const entry = response.data.entry

      if (entry) {
        // Set today's entry ID
        setTodayEntryId(entry._id)

        // Prefill form with today's entry
        setWater(entry.waterIntake || 0)
        setMood(entry.mood || '')
        setActivityTime(entry.exercise || '')
        setSteps(entry.steps || '')
        setDistance(entry.distance || '')
        setDidExercise(entry.didExercise || false)
        setDidYoga(entry.didYoga || false)
      } else {
        setTodayEntryId(null)
      }
    } catch (error) {
      console.error('Error loading today\'s entry:', error)
    }
  }

  const loadEntries = async (uid) => {
    try {
      const response = await axios.get(`https://pcodproject.onrender.com/api/entries?userId=${uid}`)
      setHistory(response.data.entries)
    } catch (error) {
      console.error('Error loading entries:', error)
    }
  }

  const saveToHistory = async () => {
    if (!userId) return

    // Validate that at least one field has data
    const hasData = water > 0 || mood || activityTime || steps || distance || didExercise || didYoga

    if (!hasData) {
      setError('Please enter at least one value')
      return
    }

    setError('')

    try {
      const newEntry = {
        userId,
        date: new Date().toISOString(),
        mood,
        symptoms: [],
        waterIntake: water,
        sleepHours: '',
        exercise: activityTime,
        steps: steps ? parseInt(steps) : 0,
        distance: distance ? parseFloat(distance) : 0,
        didExercise,
        didYoga,
        notes: ''
      }

      await axios.post('https://pcodproject.onrender.com/api/entries', newEntry)

      // Reload today's entry to get the ID and update history
      await loadTodayEntry(userId)
      await loadEntries(userId)

      // Do NOT clear the form fields
    } catch (error) {
      console.error('Error saving entry:', error)
    }
  }

  const deleteTodayEntry = async () => {
    if (!todayEntryId) return

    try {
      await axios.delete(`https://pcodproject.onrender.com/api/entries/${todayEntryId}`)

      // Clear form
      setWater(0)
      setMood('')
      setActivityTime('')
      setSteps('')
      setDistance('')
      setDidExercise(false)
      setDidYoga(false)
      setTodayEntryId(null)

      // Reload history
      await loadEntries(userId)
    } catch (error) {
      console.error('Error deleting entry:', error)
    }
  }

  const deleteEntry = async (id) => {
    try {
      await axios.delete(`https://pcodproject.onrender.com/api/entries/${id}`)
      setHistory(history.filter(entry => entry._id !== id))
    } catch (error) {
      console.error('Error deleting entry:', error)
    }
  }

  const startEdit = (entry) => {
    setEditingId(entry._id)
    setEditData({
      waterIntake: entry.waterIntake,
      mood: entry.mood,
      exercise: entry.exercise,
      symptoms: entry.symptoms,
      sleepHours: entry.sleepHours,
      notes: entry.notes
    })
  }

  const saveEdit = async () => {
    try {
      const response = await axios.put(`https://pcodproject.onrender.com/api/entries/${editingId}`, editData)
      setHistory(history.map(entry =>
        entry._id === editingId ? response.data.entry : entry
      ))
      setEditingId(null)
      setEditData({})
    } catch (error) {
      console.error('Error updating entry:', error)
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditData({})
  }

  const addWater = () => {
    setWater(water + 1)
  }

  const removeWater = () => {
    if (water > 0) setWater(water - 1)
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
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Daily Tracker</h1>
        <p className="text-gray-600">Track your daily wellness activities</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Water Intake */}
        <div className="bg-white rounded-xl p-5 shadow-sm h-full border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-3">💧 Water Intake</h3>
          <div className="flex items-center justify-center space-x-4 mb-3">
            <button
              onClick={removeWater}
              className="w-10 h-10 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
            >
              -
            </button>
            <div className="text-4xl font-bold text-gray-900">
              {water}
            </div>
            <button
              onClick={addWater}
              className="w-10 h-10 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors"
            >
              +
            </button>
          </div>
          <p className="text-center text-gray-500 text-sm">Glasses of water</p>
        </div>

        {/* Mood Tracker */}
        <div className="bg-white rounded-xl p-5 shadow-sm h-full border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-3">😊 Today's Mood</h3>
          <div className="flex justify-around">
            {['😊', '🙂', '😐', '😔', '😢'].map((emoji) => (
              <button
                key={emoji}
                onClick={() => setMood(emoji)}
                className={`text-3xl p-2 rounded-lg transition-all ${mood === emoji ? 'bg-gray-100 scale-110' : 'hover:bg-gray-100'}`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Activity Tracker */}
        <div className="bg-white rounded-xl p-5 shadow-sm h-full border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-3">🏃 Activity Tracker</h3>
          <div className="space-y-3">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={didExercise}
                onChange={(e) => setDidExercise(e.target.checked)}
                className="w-5 h-5 text-gray-900 rounded"
              />
              <span className="text-gray-700 text-sm">Did Exercise Today?</span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={didYoga}
                onChange={(e) => setDidYoga(e.target.checked)}
                className="w-5 h-5 text-gray-900 rounded"
              />
              <span className="text-gray-700 text-sm">Did Yoga Today?</span>
            </label>
            <div>
              <label className="block text-gray-700 mb-2 text-sm">Total Time Spent (minutes)</label>
              <input
                type="number"
                value={activityTime}
                onChange={(e) => setActivityTime(e.target.value)}
                placeholder="Enter total time"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none text-sm"
              />
            </div>
          </div>
        </div>

        {/* Steps Tracker */}
        <div className="bg-white rounded-xl p-5 shadow-sm h-full border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-3">👟 Steps Tracker</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-gray-700 mb-2 text-sm">Steps Walked Today</label>
              <input
                type="number"
                value={steps}
                onChange={(e) => setSteps(e.target.value)}
                placeholder="Enter number of steps"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2 text-sm">Distance Covered (km)</label>
              <input
                type="number"
                step="0.01"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                placeholder="Enter distance in km"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Save to History Button */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={saveToHistory}
          className="px-8 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all shadow-sm hover:shadow-md"
        >
          Save Today's Entry
        </button>
      </div>

      {/* History Section */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">📅 History</h2>
        {history.length === 0 ? (
          <div className="bg-white rounded-xl p-8 shadow-sm text-center border border-gray-100">
            <p className="text-gray-500">No entries yet. Start tracking your daily activities!</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-7 gap-4 p-4 bg-gray-50 border-b border-gray-100">
              <div className="font-semibold text-gray-700">Date</div>
              <div className="font-semibold text-gray-700">Water</div>
              <div className="font-semibold text-gray-700">Mood</div>
              <div className="font-semibold text-gray-700">Activity</div>
              <div className="font-semibold text-gray-700">Steps</div>
              <div className="font-semibold text-gray-700">Distance</div>
              <div className="font-semibold text-gray-700">Actions</div>
            </div>

            {/* History Entries */}
            {history.map((entry) => {
              const formatDate = new Date(entry.date).toLocaleDateString()

              return (
                <div key={entry._id} className="border-b border-gray-100 last:border-b-0">
                  {editingId === entry._id ? (
                    // Edit Mode
                    <div className="p-4 bg-gray-50">
                      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-4">
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Water</label>
                          <input
                            type="number"
                            value={editData.waterIntake}
                            onChange={(e) => setEditData({ ...editData, waterIntake: parseInt(e.target.value) })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Mood</label>
                          <input
                            type="text"
                            value={editData.mood}
                            onChange={(e) => setEditData({ ...editData, mood: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Activity (min)</label>
                          <input
                            type="number"
                            value={editData.exercise}
                            onChange={(e) => setEditData({ ...editData, exercise: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Notes</label>
                          <input
                            type="text"
                            value={editData.notes}
                            onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          />
                        </div>
                        <div className="flex items-end space-x-2">
                          <button
                            onClick={saveEdit}
                            className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600"
                          >
                            Save
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="px-4 py-2 bg-gray-400 text-white rounded-lg text-sm hover:bg-gray-500"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // View Mode
                    <div className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
                        <div className="font-medium text-gray-900">{formatDate}</div>
                        <div className="text-gray-600">💧 {entry.waterIntake}</div>
                        <div className="text-gray-600">{entry.mood || '-'}</div>
                        <div className="text-gray-600">🏃 {entry.exercise ? `${entry.exercise}m` : '-'}</div>
                        <div className="text-gray-600">👟 {entry.steps || '-'}</div>
                        <div className="text-gray-600">📍 {entry.distance ? `${entry.distance}km` : '-'}</div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => startEdit(entry)}
                            className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-sm hover:bg-blue-200 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteEntry(entry._id)}
                            className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default DailyTracker
