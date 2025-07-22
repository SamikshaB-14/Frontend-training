import React from 'react'
import { useState } from 'react'
import Header from './Header';
import { useCallback } from 'react';

const UseCallback = () => {

    const [count, setCount] = useState(0);

    // const newFunction = () => {} // when the prop is changing the newFunction is creating again 
    const newFunction = useCallback(() => {}, []) // useCallback will not create another function, it will use cached function, not leading for new reference
  return (
    <div
     style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"}} >
       <Header newFunction={newFunction}/> {/*header is re-rendering again and again, a new reference is asigned*/}
       <h1>{count}</h1>
       <button onClick={() => setCount(prev => prev+1)}>Add One </button>
    </div>
  )
}

export default UseCallback
