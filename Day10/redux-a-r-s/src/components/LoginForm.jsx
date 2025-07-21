import React, { Component } from "react";
import { connect } from "react-redux";
import { login } from "../redux/actions";

class LoginForm extends Component {
  state = {
    username: "",
    password: "",
  };

  // Update local state on form input change
  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  // Fake login: only accepts admin / 1234
  handleLogin = (e) => {
    e.preventDefault();
    const { username, password } = this.state;
    if (username === "admin" && password === "1234") {
      this.props.login(username); // Dispatch login action
    } else {
      alert("Invalid credentials");
    }
  };

  render() {
    return (
      <form onSubmit={this.handleLogin} className="p-4 border w-1/2 mx-auto mt-10">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        {/* Username Input */}
        <input
          type="text"
          name="username"
          placeholder="Username"
          className="border p-2 mb-2 block w-full"
          onChange={this.handleChange}
          value={this.state.username}
        />

        {/* Password Input */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border p-2 mb-4 block w-full"
          onChange={this.handleChange}
          value={this.state.password}
        />

        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Login
        </button>
      </form>
    );
  }
}

// mapDispatchToProps allows you to dispatch actions from a class component using this.props.
// Use mapDispatchToProps to dispatch login action
const mapDispatchToProps = (dispatch) => ({
  login: (username) => dispatch(login(username)),
});

// mapStateToProps is a function that lets you access Redux store state and pass it
// as props to your class component.
// No need for mapStateToProps here, so pass `null`
export default connect(null, mapDispatchToProps)(LoginForm);
