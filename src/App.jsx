import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <div className='header'>
        <Navbar />
      </div>

      <div className='main'>
        <p>Visual Aid</p>
        
      </div>

      <div className='footer'>
        <h2>Created by Zu</h2>
      </div>

    </>
  )
}

export default App
