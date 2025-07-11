import React, { useState } from 'react';
import Counter from './Counter';

// Main file, which holds the count state
// it passes count, onIncreament, and onDecrement to the child via props.
const App = () => {
  // this is the step 1, which defines the state in the parent
  const [count, setCount] = useState(0);
  // state variable, count 
  // state is built in react object that holds dynamic data for a component, the 
  // data that can change over time based on user interaction, server response, or any event.

  // step 2, which defines the functions that updates the state
  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);

  // step 3, pass state and functions to the child via props
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Parent Component</h1>
       {/*Keeping the source of truth (state) in the component that needs to control it
         Passing handler functions to children when children need to trigger state updates */}
     {/*Buttons call the functions passed from the parent */}
      <Counter 
        count={count} 
        onIncrement={increment} 
        onDecrement={decrement} 
      />
      
    </div>
  );
};

export default App;
