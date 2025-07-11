import { useState } from 'react';
import './App.css';
import { ReactMemo } from './ReactMemo';
import { ImpureComponent } from './component/ImpureComponent';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Keeping components impure</h1>
      <ReactMemo />
      <ImpureComponent />
      <ImpureComponent />
      <ImpureComponent /> 
      <ImpureComponent />
    </>
  );
}

export default App;
