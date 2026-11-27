import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-10 shadow-2xl text-center">
        <h1 className="text-4xl font-bold text-blue-600">
          AI Resume Analyzer
        </h1>

        <p className="mt-4 text-gray-600">
          Tailwind CSS successfully installed!
        </p>

        <button className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>
    </div>
  )
}

export default App
