import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
 if (count == 21){
  setCount(count - 20)
 }
 if (count == -1){
  setCount(count + 20)
 }
  return (
    <>
    <h1>Good Morning</h1>
    <p>Counter value :{count}</p>
    <button onClick={()=>(setCount(count+1))}>Add value {count}</button>
    <hr />
    <button onClick={()=>(setCount(count-1))}>Sub value {count}</button>
    </>
  )
}

export default App
