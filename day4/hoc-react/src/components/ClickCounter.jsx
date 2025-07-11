import React from "react";
import withCounter from "./withCounter";

// ClickCounter receives `count` and `increment` from the HOC
const ClickCounter = ({ count, increment }) => {
  return (
    <button onClick={increment}>
      Clicked {count} times
    </button>
  );
};

// Exporting the wrapped version
export default withCounter(ClickCounter);
