import React, { useEffect, useState } from "react";

// useEffect 
//  the useEffect hook allows us to perform side effects in our components 
//  eg : 
//  fetching data from api 
//  directly updating the dom 
//  timers like setTimeout and setInterval 
//  it is three types without array (renders each time), 
//  [] - renders only one time 
//  [a,b] => renders only when the state is changed 

function UseEffectExample() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("React");

  // 1. Runs on every render
  useEffect(() => {
    console.log("1. useEffect with NO dependency → runs on every render");
  });

  // 2. Runs once on mount
  useEffect(() => {
    console.log("2. useEffect with [] → runs only once (on mount)");
    alert("Welcome! (only shown once)");
  }, []);

  // 3. Runs only when `name` changes
  useEffect(() => {
    console.log(`3. useEffect with [name] → runs only when 'name' changes: ${name}`);
  }, [name]);

  return (
    <div 
        style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center", 
        padding: "20px", 
        fontFamily: "sans-serif"}}>
      <h3>useEffect - All 3 Conditions</h3>

      <br />
      <h3>1. Count (Triggers re-render)</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}
        style={{ backgroundColor:"skyblue ", color: "black", padding: "10px 20px",marginRight: "10px", border: "none",
        borderRadius: "5px"}}>
        Increase Count</button>

      <br />
      <h3>2. One-time Mount Effect</h3>
      <p>Alert was triggered only once, consoled the message.</p>

      <br />
      <h3>3. Track Name Change</h3>
      <p>Current Name: {name}</p>
      <button onClick={() => setName("ReactJS")}
        style={{ backgroundColor:"skyblue ", color: "black", padding: "10px 20px",marginRight: "10px", border: "none",
        borderRadius: "5px"}}>Set to ReactJS</button><br />
      <button onClick={() => setName("Javascript")}
        style={{ backgroundColor:"skyblue ", color: "black", padding: "10px 20px",marginRight: "10px", border: "none",
        borderRadius: "5px"}}>Set to Javascript</button>
    </div>
  );
}

export default UseEffectExample;
