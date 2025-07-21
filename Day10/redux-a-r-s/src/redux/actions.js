// Action Types (string constants for reliability)
export const LOGIN = "LOGIN";
export const LOGOUT = "LOGOUT";

// Action Creator for login
export const login = (username) => ({
  type: LOGIN,
  payload: username, // username will be stored in Redux
});

// Action Creator for logout
export const logout = () => ({
  type: LOGOUT,
});
