import { useState } from 'react'
import SimpleKeyList from "./SimpleKeyList";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div>
      <h1>React Key Prop Example</h1>
      <SimpleKeyList />
    </div>
    </>
  )
}

export default App
