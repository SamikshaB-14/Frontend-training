import { createStore } from "redux";
import authReducer from "./reducer";

// Creating Redux store using reducer
export const store = createStore(authReducer);
