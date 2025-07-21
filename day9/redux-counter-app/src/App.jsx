import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './redux/actions';

function App() {
  const count = useSelector((state) => state.count); //React-Redux hook as useSelector to read data from the Redux store.
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: '10px', marginLeft: '480px' }}>
      <h1 style={{color: 'brown'}}>Redux Counter</h1>
      <h2 style={{color:"green"}}>{count}</h2>

      <button onClick={() => dispatch(increment())} style={{color: "red"}}>Increment</button>{' '}
      <button onClick={() => dispatch(decrement())} style={{color: "blue"}}>Decrement</button>
    </div>
  );
}

export default App;
