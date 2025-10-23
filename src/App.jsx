import React from 'react'
import About from './components/About'
import Address from './components/Address'
import FavoriteSubjects from './components/FavoriteSubjects'
import './App.css'

const App = () => {
  return (
    <>
      <div className="max-w-5xl mx-auto mt-10 bg-white rounded-md shadow-md space-y-2 ">
        <div className="bg-pink-200 rounded-t-md text-center p-3 text-gray-800 border-b-2 border-pink-400">My Profile</div>
        <div className="grid grid-cols-3 gap-2 p-4">
          <About/>
          <Address/>
          <FavoriteSubjects/>
        </div>
      </div>
    </>
  )
}

export default App