import { createStore, combineReducers, applyMiddleware } from 'redux';
import {thunk} from 'redux-thunk';
import postReducer from '../features/post/postSlice';

// Combine all reducers into one root reducer
const rootReducer = combineReducers({
    posts: postReducer,  // posts will hold the postreducer state
});

// Create Redux store with thunk middleware for async action
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;

/*Redux thunk
it is middleware that allows you to write action creator that return a function instead of an action.
This function can perform asynchronous logic (like API requests) and dispatch actions aftre the operation is complete 
(e.g. fetching tasks and then dispatching them to the store).

When you return a function from an action creator, redux thunk provides the dispatch function as an argument.
This allows you to manually dispatch other actions (e.g. when an API call succeeds or fails).
 */