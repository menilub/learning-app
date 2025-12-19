import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import api from './services/api'

function HomePage() {
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const checkBackendHealth = async () => {
      try {
        const response = await api.get('/health')
        setHealth(response.data)
        setError(null)
      } catch (err) {
        setError('Unable to connect to backend')
        console.error('Health check failed:', err)
      } finally {
        setLoading(false)
      }
    }

    checkBackendHealth()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="card max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Learning App
        </h1>
        <p className="text-gray-600 mb-6">
          Spring Boot + React Monorepo
        </p>

        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h2 className="font-semibold text-gray-800 mb-2">Backend Status</h2>
            {loading && (
              <div className="flex items-center justify-center gap-2 text-gray-500">
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Checking...</span>
              </div>
            )}
            {error && (
              <div className="flex items-center justify-center gap-2 text-red-600">
                <span className="inline-block w-3 h-3 bg-red-500 rounded-full"></span>
                <span>{error}</span>
              </div>
            )}
            {health && (
              <div className="flex items-center justify-center gap-2 text-green-600">
                <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
                <span>Connected - {health.status}</span>
              </div>
            )}
          </div>

          <div className="flex gap-3 justify-center">
            <button className="btn btn-primary">
              Get Started
            </button>
            <button className="btn btn-secondary">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </Router>
  )
}

export default App
