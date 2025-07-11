import React, { useState } from "react";
import FunctionalMethod from "./FunctionalMethod";  // importing the child functional component

// this component act as parent
function App() {
  // state in parent to pass as a prop to child
  const [parentMessage, setParentMessage] = useState("Initial Parent Message");

  return (
    <div>
      <h1>React Lifecycle with Functional Component</h1> 
      {/* button to change parent's message and trigger prop change in child */}
      <button className="btn-shadow" onClick={() => setParentMessage("Updated from Parent!")}>
        Click here to - Update Parent Message
      </button>
      {/* passing prop as 'message' to the child component  */}
      <FunctionalMethod message={parentMessage} /> 
    </div>
  );
}

export default App;
