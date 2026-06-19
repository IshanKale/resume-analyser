import { useState } from 'react'
import './App.css'
import Analysepage from './component/ResumeAnalyzer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Analysepage></Analysepage>
    </>
  )
}

export default App
