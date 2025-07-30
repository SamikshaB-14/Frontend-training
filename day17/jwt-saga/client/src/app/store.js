import { createStore, applyMiddleware, combineReducers } from "redux";
import {thunk} from "redux-thunk";
import postReducer from "../features/post/postSlice";

// combining all reducers into one rootReducer
const rootReducer = combineReducers({
  posts: postReducer, 
});

// create redux Store with thunk middleware for implementing async actions
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
