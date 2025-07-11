import React, { useEffect, useRef } from "react";

export const SmartCounter = ({ count }) => {
    // useRef stores the previous value of `count` between renders, does not causes re-render
    const previousCount = useRef(count);

    // This useEffect runs after each render
    useEffect(() => {
        // Check if count has changed since the last render
        if (previousCount.current !== count) {
        console.log("SmartCounter re-rendered: count changed");
          // Update the reference to the new count
        previousCount.current = count;
        } else {
         // If count is the same, we just skip logic (like a PureComponent would)
        console.log("SmartCounter: Skipped logic, same count");
        }
  });

  return <h2>SmartCounter: {previousCount.current}</h2>;
};
