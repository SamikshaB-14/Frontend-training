import React, { useState, useEffect, useRef, memo, use } from "react";

// memo() prevents unnecessary re-renders (like shouldComponentUpdate in class)
const FunctionalMethod = memo(({ message }) => {
    //local state, like constructor initialization in class
    const [localMessage, setLocalMessage] = useState("Hello");

    
    const firstRender = useRef(true);
    const prevProps = useRef(); // store the previos value of message prop

  console.log("render(): Functional component re-rendered"); // replacement of render()

  useEffect(() => { // replacement of componentDidMount()
    console.log("componentDidMount(): Component mounted");
  }, []); // runs once on mount
  useEffect(()=>{
    console.log("componentDidMount(): Component mounted");

  },[])

  useEffect(() => { // replacement of componentDidUpdate()
    if (!firstRender.current) {
      console.log("componentDidUpdate(): Component updated");
    } // runs after every update
  });

  useEffect(() => { 
    if (prevProps.current && prevProps.current !== message) {
      console.log("componentWillReceiveProps(): Props changed");
    }
    prevProps.current = message;
  }, [message]); // runs whenever 'messsage' props changes

  // marks that first render is complete
  useEffect(() => {
    firstRender.current = false;
  }, []);

  return (
    <div style={{ border: "2px solid gray", padding: "1rem", marginTop: "1rem" }}>
      <h2>Child Functional Component</h2>
      <p>Prop message from parent: {message}</p>
      <p>Local state message: {localMessage}</p>
      <button className="btn-shadow" color="blue" onClick={() => setLocalMessage("Hi")}>
        Change Local Message
      </button>
    </div>
  );
});

export default FunctionalMethod;
