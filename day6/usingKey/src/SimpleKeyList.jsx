// SimpleKeyList.jsx
import React, { useState } from "react";

// list of available fruits source
const allFruits = [ "Mango", "Apple",  "Cherry", "Banana", "Orange", "Grapes"];

function SimpleKeyList() {
  // This state stores only the fruits currently displayed
  const [displayedFruits, setDisplayedFruits] = useState(["Apple", "Banana"]);

  // The function adds the next fruit from list
  const addFruit = () => {
    // this will find the first fruit from allFruits that's not already in displayedFruits
    const nextFruit = allFruits.find(fruit => !displayedFruits.includes(fruit));

    // If there’s a fruit left to add, update the displayed list
    if (nextFruit) {
      setDisplayedFruits([...displayedFruits, nextFruit]);
    }
  };

  return (
    <div>
      <h2>Fruit List</h2>

      {/* Button to add a new fruit from the source list */}
      <button onClick={addFruit} disabled={displayedFruits.length === allFruits.length}>
        Add Fruit
      </button>

      {/* Render the displayed fruit list */}
      <ol style={{ paddingLeft: "1em", listStylePosition: "inside" }}>
        {displayedFruits.map((fruit) => (
          // Use fruit name as key (safe here since fruit names are unique)
          <li key={fruit}>{fruit}</li>
        ))}
      </ol>
    </div>
  );
}

export default SimpleKeyList;
