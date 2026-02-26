import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  
  return (
    <div className='container'>

      <div className='header'>
        <Navbar />
      </div>

      <div className='main'>
        <p>Visual Aid</p>
        
      </div>

      <div className='footer'>
        <h2>Created by Zu</h2>
      </div>

    </div>
  )
}

export default App
