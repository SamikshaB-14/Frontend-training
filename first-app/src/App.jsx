// React app entry point, react is library (because it target specific functionality) not a framework (aims for many functionality).

import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import NavBar from './components/NavBar.jsx';
import Footer from './components/Footer.jsx';
import Card from "./components/Card.jsx"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <NavBar/>
    <br /><br />
    <div>
      This is my site's main component !
    </div>
    <br /><br />
    <div className="cards">
      <Card title="Card 1 prop" description="card 1 description prop" />
      <Card title="Card 2 prop" description="card 2 description prop" />
      <Card title="Card 3 prop" description="card 3 description prop" />
      <Card title="Card 4 prop" description="card 4 description prop" />
    </div>
      {/* <div>This is jsx. 
        <br>Closing tags are important</br><br>Just a single tag should be returned</br>
        <br>here for identification we don't use "class" rather use "ClassName"</br>
      </div> */}

      <Footer/>
    </>
  )
}

export default App
