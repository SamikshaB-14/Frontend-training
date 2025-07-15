/*
useMemo is a React Hook that memoizes the result of a calculation
so that expensive computations don't rerun unnecessarily on every render

We use it to optimize the performance by memoising expeensive functions. It 
also prevent recalculation values when inputs(dependencies) haven't changed.

When a function or computation is slow or heavy, and it doesn't need to rerun unless specific state/props change.
*/

import { useMemo, useState } from "react";
import React from 'react';

function Memo(props) {

    const [counterOne, setCounterOne] = useState(0);
    const [counterTwo, setCounterTwo] = useState(0);

    const IncrementOne = () => {
        setCounterOne(counterOne + 1);
    }

    const IncrementTwo = () => {
        setCounterTwo(counterTwo + 1);
    }

    // Memoized value - it runs only when counterOne changes
    // this is to prevent unnecessary execution of a heavy loop every time.
    const isEven = useMemo(() => {
        console.warn("This function 'isEven' is running in bg")

        let i = 0; // unwanted function shouldn't be called 
        while(i < 20000) i++; // this will slower the process, to test, why we need memo !
        
        return counterOne%2 === 0;
    }, [counterOne]); // useMemo will only run when the counterOne value will be changed, basically it's the dependency

    return (
        <div 
            style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center"}}>
            <button onClick={IncrementOne} style={{ backgroundColor:"skyblue ", color: "black", padding: "10px 20px",marginRight: "10px", border: "none",
                borderRadius: "5px"}}>Counter : {counterOne}</button>
            <span>{isEven?"Even":"Odd"}</span>
            {/* <button onClick={IncrementTwo} style={{ backgroundColor:"skyblue ", color: "black", padding: "10px 20px",marginRight: "10px", border: "none",
                borderRadius: "5px"}}>Counter : {counterTwo}</button> */}
        </div>
    );
}

export default Memo;