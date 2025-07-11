import { useState } from 'react';

// This component uses useState to toggle styles dynamically
function ConditionalStyle() {
  const [isActive, setIsActive] = useState(false);

  // The style object updates based on the isActive state
  const styles = {
    backgroundColor: isActive ? "lightgreen" : "lightcoral",
    padding: "10px",
    margin: "10px 0",
    border: "2px solid #333",
    textAlign: "center"
  };

  return (
    <div style={styles}>
      <p>{isActive ? "Active Mode" : "Inactive Mode"}</p>

      {/* Toggling style on button click */}
      <button onClick={() => setIsActive(!isActive)}>
        Toggle Status
      </button>
    </div>
  );
}

export default ConditionalStyle;
