import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { incrementAction, decrementAction } from '../redux/actions';

const Counter = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.count);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Redux Saga Counter</h2>
      <p style={styles.count}>{count}</p>
      <div style={styles.btnContainer}>
        <button onClick={() => dispatch(incrementAction())} style={styles.btn}>
          Increment
        </button>
        <button onClick={() => dispatch(decrementAction())} style={styles.btn}>
          Decrement
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '100px',
    fontFamily: 'Arial',
  },
  title: {
    fontSize: '24px',
    marginBottom: '20px',
  },
  count: {
    fontSize: '48px',
    margin: '20px 0',
  },
  btnContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
  },
  btn: {
    fontSize: '16px',
    padding: '10px 20px',
    cursor: 'pointer',
    borderRadius: '8px',
    backgroundColor: '#1976d2',
    color: '#fff',
    border: 'none',
  },
};

export default Counter;
