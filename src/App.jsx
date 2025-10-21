import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hideshow from './components/Hideshow'
import Counter from './components/Counter'

function App() {
  const [count, setCount] = useState(0)
  function cont(){
    setCount((a)=>{return a+1})

  }

  return (
    <>
    
    <Counter/>
    <Hideshow/>

   

    </>
  )
}

export default App
