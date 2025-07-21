import React, { Component } from "react";
import { connect } from "react-redux";
import { logout } from "../redux/actions";

class Dashboard extends Component {
  render() {
    const { username, logout } = this.props;

    return (
      <div className="p-4 w-1/2 mx-auto mt-10 border">
        <h2 className="text-2xl font-bold mb-4">Welcome, {username}!</h2>
        <p>You are now logged in.</p>

        <button
          onClick={logout}
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    );
  }
}

// Use mapStateToProps to get username from Redux state
const mapStateToProps = (state) => ({
  username: state.username,
});

// Use mapDispatchToProps to allow dispatching logout
const mapDispatchToProps = (dispatch) => ({
  logout: () => dispatch(logout()),
});

export default connect(mapStateToProps, mapDispatchToProps)(Dashboard);
