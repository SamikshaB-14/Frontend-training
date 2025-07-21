import { LOGIN, LOGOUT } from "./actions";

// Initial state of the auth system
const initialState = {
  isLoggedIn: false,
  username: "",
};

// Reducer handles LOGIN and LOGOUT actions
const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN:
      return {
        ...state,
        isLoggedIn: true,
        username: action.payload, // Set the logged-in user's name
      };

    case LOGOUT:
      return {
        ...state,
        isLoggedIn: false,
        username: "",
      };

    default:
      return state; // Return existing state for unknown actions
  }
};

export default authReducer;
