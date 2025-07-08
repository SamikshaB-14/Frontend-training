import React, { useState } from 'react';
// import logo from './logo.svg';
import './App.css';

const App = () => {
  const [count, setCount] = useState(0);
  const [toggle, setToggle] = useState(false);

  const handleClick = () => { // event handler
    // React batches multiple state updates inside event handlers (like onClick) to avoid multiple re-renders.
    setCount(count => count + 1);
    setToggle(toggle => !toggle);
  }

  console.log("Rendered", count, toggle);

  return (
    <div className="App">
      <button onClick={handleClick}>Click Here</button>
      <div>Count: {count}</div>
      <div>Toggle : {toggle.toString()}</div>
    </div>
  );
};
  
export default App;
