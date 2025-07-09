// main file to execute
import React, { useState } from 'react';
import Child from './child'; // importing the child component

// parent component
const App = () => {
  // State - holds the message that may change 
  const [message, setMessage] = useState("Hello from Parent");

  // Function - passed to child, allows child to update parent's state
  const updateMessage = (newMessage) => {
    setMessage(newMessage); // state update triggers re-render
  };

  return (
    <div>
      <h1>Parent Component</h1> {/*Showing current state in parent.*/}
      <p>Current Message: {message}</p>

      {/*Passing message and function to the child via props */}
      <Child message={message} onUpdateMessage={updateMessage} />
    </div>
  );
};

export default App;
