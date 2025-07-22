import { useState } from "react"; // hook to declare and manage state in functional components.
import ReactDOM from "react-dom/client"; // creates a root for rendering your React app

// useState 
// -> usestate is a react hook which creates a state variable 
// -> which helps us to track state in component and updates the ui when sate changes 
function Car() {
    const [ car, setCar ]  = useState ({  // Stores the car object as state
        brand : "Ford",  
        model : "Mustang",
        year : "1964",
        color : "red"
    });

    const updateColor = () => {
        setCar (previousState => {  // functional form: previousState => {...} to safely get the latest state.
                                    // ...previousState keeps all the existing values (brand, model, year).
            return {...previousState, color : "grey"}
        });
    }

    return (
        <>
        <div style={{
           display: "flex",
           flexDirection: "column",
           justifyContent: "center",
           alignItems: "center"}}>
            <h2>Use State</h2>
            <h3>My {car.brand}</h3>
            <p>
                It's a {car.color} {car.model} from {car.year}.
            </p>
            <button type="button" onClick={updateColor}
            style={{ backgroundColor:"skyblue ", color: "black", padding: "10px 20px",marginRight: "10px", border: "none",
            borderRadius: "5px"}}
            >Color changes to grey</button>
        </div>
        </>
    )
}

export default Car;