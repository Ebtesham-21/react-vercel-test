import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import QueueDisplay from './components/QueueDisplay'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Learn react with Chaicode.com</h1>
      <p>This is a sub heading</p> 
    </>
     
  )
}

export default App
