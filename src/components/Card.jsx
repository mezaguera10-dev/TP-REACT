import React from 'react'

function card() {
  return (
       <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-6 text-center w-80">

        <h2 className="text-2xl font-bold text-gray-800">
          Ahmed Mezaguer
        </h2>

        <p className="text-gray-500 mt-2 mb-5">
          Développeur Full Stack
        </p>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition">
          Contacter
        </button>

      </div>

    </div>
  )
}

export default card
