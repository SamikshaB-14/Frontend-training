import React from 'react';
import "./Card.css"
const Card = (props) => {
    return (
        <div className='card' style={{overflow: "hidden"}}>
    <img 
    src="https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" 
    alt="Code Icon" 
    width="233"
    style={{border: "2px solid black"}} 
    />            <h1>{props.title}</h1>
            <p>{props.description}</p>
        </div>
    )
}

export default Card;