// App.jsx
import Component from "./Component.jsx";

function App() {
  return (
    <>
      {/* Passing props: name is a string, age is a number */}
      <Component name="Sami" age={15} />
      {/* If we wrote age="15" (string), we'll get a PropTypes warning */}
    </>
  );
}

export default App;
