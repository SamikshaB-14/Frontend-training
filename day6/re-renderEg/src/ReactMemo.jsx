import { useState } from "react";
import Count from "./MemoCount"; // child component 

export const ReactMemo = () => {
    const [count, setCount] = useState(0); // parent component holding state as 'count'
    return (
        <>
        <div className="p-4 h-52 font-display tracking-wider flex flex-col justify-center items-center">
            <h1>{count}</h1>
            <button className="btn bg-cyan-500 py-1 px-3" 
            onClick={()=>{ setCount((prev) => prev+1)}}>Increment</button>
        </div>
        {/* Rendering the child component */}
        {/* But the child has no props and is memoized — so it won’t re-render unnecessarily */}
        <Count/> {/* stateless child */}
        </>
    )
}