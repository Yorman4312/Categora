import { useState } from 'react'
import './App.css'
import { RouterApp } from './routers/RouterApp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <RouterApp />
    </>
  )
}

export default App
