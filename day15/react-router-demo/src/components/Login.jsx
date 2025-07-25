import React from "react";

// Functional component to display the Login form
const Login = () => {
  return (
    <>
      <h2>Login Page</h2> {/* Page title */}

      <form>
        {/* Input field for username */}
        <input type="text" placeholder="Username" /><br /><br />

        {/* Input field for password */}
        <input type="password" placeholder="Password" /><br /><br />

        {/* Submit button */}
        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default Login; // Exporting the component
