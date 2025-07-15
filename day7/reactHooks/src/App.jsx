import React from "react";
import Car from "./components/UseState.jsx"; //Import your custom component
import UseEffectExample from "./components/UseEffect.jsx";
import UseReducerExample from "./components/UseReducer.jsx";
import Memo from "./components/UseMemo.jsx";
import UseCallback from "./components/UseCallback.jsx";

function App() {
  return (
    <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"}}>
      <h2>Hooks in React</h2>
      <h3>Welcome to My Car App</h3>
      <Car />  {/* Use Car component here */}
     
      <UseEffectExample/>
    
      <UseReducerExample />
      
      <h2>UseMemo example</h2>
      <Memo/>
      
      <h3>UseCallback example</h3>
      <UseCallback/>
    </div>
  );
}

export default App;
