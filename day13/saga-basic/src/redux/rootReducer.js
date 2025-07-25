import { combineReducers } from 'redux';
import { counterReducer } from './reducer';

// this is the rootreducer it will combine the reducers alltogether

const rootReducer = combineReducers({
  counter: counterReducer,
});

export default rootReducer;
