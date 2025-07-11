import React, { useState } from "react";

// This is the HOC: it takes a component and returns a new component
const withCounter = (WrappedComponent) => {
  const WithCounterComponent = () => {
    const [count, setCount] = useState(0);

    const increment = () => {
      setCount((prev) => prev + 1);
    };

    // Pass count and increment as props to the wrapped component
    return <WrappedComponent count={count} increment={increment} />;
  };

  return WithCounterComponent;
};

export default withCounter;
