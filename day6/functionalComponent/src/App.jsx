import React, { useState } from "react";
import { SmartCounter } from "./component/SmartCounter";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("React");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Functional Component (Pure-like without React.memo)</h1>

      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <button onClick={() => setName(name + "!")}>Change Name</button>

      <SmartCounter count={count} />

      <p>Name: {name}</p>
    </div>
  );
}

export default App;
