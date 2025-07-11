import React from 'react';

// this is child component, it receives data and functions from the parent via props
// it will displays the count and calls the parent functions on button click.
// when the button is clicked, the parent updates its state, and react re-renders(react runs the component function again to update the UI because something changed) the components.

// functional component that accepts props from the parent
const Counter = ({ count, onIncrement, onDecrement }) => {
  return (
    <div>
      <h2>Child Component (Counter)</h2>
      {/*Displaying the current count from props */}
      <p style={{ fontSize: '24px' }}>Count: {count}</p>
      
      {/*Buttons call the functions passed from the parent */}
      <button onClick={onIncrement}> + Increment</button>
      <button onClick={onDecrement} style={{ marginLeft: '10px' }}>
       - Decrement
      </button>
    </div>
  );
};

export default Counter;
