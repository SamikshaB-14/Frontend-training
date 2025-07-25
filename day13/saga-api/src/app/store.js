import { createStore, applyMiddleware, combineReducers } from 'redux';
import createSagaMiddleware from 'redux-saga';
import postReducer from '../features/post/postReducer';
import rootSaga from '../redux/rootSaga';

// Create saga middleware
const sagaMiddleware = createSagaMiddleware();

// Combine reducers
const rootReducer = combineReducers({
  posts: postReducer,
});

// Create store with saga middleware
const store = createStore(rootReducer, applyMiddleware(sagaMiddleware));

// Run saga
sagaMiddleware.run(rootSaga);

export default store;
