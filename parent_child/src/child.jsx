import React from 'react';

// child component
// this receives 'message' and 'onUpdateMessage' via props from the parent
const Child = ({ message, onUpdateMessage }) => {
  return (
    <div>
      <h2>Child Component</h2> {/*Receiving - message from parent via props */}
      <p>Message from Parent: {message}</p>

      {/*Calling - parent function via props to update state in parent */}
      <button onClick={() => onUpdateMessage("Message updated by Child")}>
        Update Message
      </button>
    </div>
  );
};

export default Child;