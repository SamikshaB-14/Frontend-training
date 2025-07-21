import React from "react";
import { connect } from "react-redux";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

// App shows login or dashboard based on Redux login state
function App({ isLoggedIn }) {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mt-6">Redux Login Example</h1>
      {isLoggedIn ? <Dashboard /> : <LoginForm />}
    </div>
  );
}

// Pull login status from Redux state
const mapStateToProps = (state) => ({
  isLoggedIn: state.isLoggedIn,
});

export default connect(mapStateToProps)(App);
