import React from "react";
import withCounter from "./withCounter";

// HoverCounter receives `count` and `increment` from the HOC
const HoverCounter = ({ count, increment }) => {
  return (
    <h2 onMouseOver={increment}>
      Hovered {count} times
    </h2>
  );
};

// Exporting the wrapped version
export default withCounter(HoverCounter);
