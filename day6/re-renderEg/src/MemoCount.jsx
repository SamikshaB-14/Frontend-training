import { useRef, memo } from "react";

// This is the CHILD component
// It doesn't use any props and is pure (no external dependencies)
// We're using useRef to track how many times it has rendered
const Count = () => { // child component

    const renderCount = useRef(0);

    console.log(`Rendring count : ${renderCount}`); // log to check re-renders
    // When a parent component re-renders, all its child components also re-render by default.
    // Even if the child’s props haven’t changed, React re-renders it just in case.
    // Solution is React.memo() or memo() - Only re-render if its props actually change.

    return (
        <div className="mt-3 font-display text-center">
            <p className="">
                Nothing changed here, checking rendering:
                <span className="text-red-600">
                    { renderCount.current++} time(s)
                </span>
            </p>
        </div>
    )
}

export default memo(Count); // React.memo(Count) 
// React.memo() is used to prevent unnecessary re-renders of a functional child component when its props 
// have not changed.