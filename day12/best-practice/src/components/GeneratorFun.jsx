import React, { useState } from 'react';


const Generator = () => {
  // Define the generator function
  function* myGenerator() {
    yield "generator function - 1";
    yield "generator function - 2";
    yield "generator function - 3";
    yield "generator function - 4";
    return;
  }


  // State to store the generated values
  const [output, setOutput] = useState([]);


  // Function to execute the generator
  const handleGenerate = () => {
    const gen = myGenerator();
    const results = [];
   
    // Iterate through the generator using .next()
    let result = gen.next();
    console.log(result)
    while (!result.done) {
      results.push(result.value);
      result = gen.next();
      console.log(result);
    }
   
    // Set the output to the array of generated values
    setOutput(results);
  };


  return (
    <div>
      <button onClick={handleGenerate}>Generate Values</button>
     
      <ul>
        {output.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}


export default Generator;
