import React, { useEffect } from "react";

function Counter1({ number }) {

    // hooks
    useEffect(() => {
        console.log("Functional component : updating...");

        return ()=>{
            console.log("Functional component : Removed");
        }
    }, [number])

    return (
        <div>
            <h1>{number}</h1>
        </div>
    )
}

export default Counter1;