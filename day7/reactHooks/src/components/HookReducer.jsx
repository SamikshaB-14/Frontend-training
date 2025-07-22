import { useReducer } from "react";

// reducer function — it handles state changes
const reducer = (state, action) => {
  console.log("Previous state:", state, ", Action:", action);

  if (action.type === "INCREMENT") {
    return {count : state.count + 1};
  }
  if (action.type === "DECREMENT") {
    return { count : state.count - 1}
  }
  if (action.type === "RESET") {
    return {count: state.count = 0};
  }
  // returning current state as fallback to avoid `undefined`
  return state;
};

const ReducerComp = () => {
  const initialState ={
    count : 0,
  };

  //using useReducer - pass reducer function and initial state (0)
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"}}>
          <h3>Use Reducer</h3>

      <h1 
      style={{ fontSize: "24px", fontWeight: "bold" }}>
        Count: {state.count}
      </h1>

      <div 
      style={{ display: "flex", marginTop: "20px" }}>
      
      <br /><br />
      {/* Dispatching actions to reducer */}
      <button 
        onClick={() => dispatch({ type: "INCREMENT" })} 
        style={{ backgroundColor:"skyblue ", color: "black", padding: "10px 20px",marginRight: "10px", border: "none",
        borderRadius: "5px"}} >Increment</button> 

      <button onClick={() => dispatch({ type: "DECREMENT" })}
        style={{ backgroundColor:"skyblue ", color: "black", padding: "10px 20px",marginRight: "10px", border: "none",
        borderRadius: "5px"}} >Decrement</button>

      <button onClick={() => dispatch({ type : "RESET" })}
        style={{ backgroundColor:"skyblue  ", color: "black" }} >
        Reset</button>
        
    </div> 
    </div>
  );
};

export default ReducerComp;
