import React from "react";

let count = 0;

export const ImpureComponent = () => {
    count = count + 1;
    return <h1>Counter {count}</h1>;
};
