import React from "react";

// Functional component to display the Register form
const Register = () => {
  return (
    <>
      <h2>Register Page</h2> {/* Page title */}

      <form>
        {/* Input field for username */}
        <input type="text" placeholder="Username" /><br /><br />

        {/* Input field for email */}
        <input type="email" placeholder="Email" /><br /><br />

        {/* Input field for password */}
        <input type="password" placeholder="Password" /><br /><br />

        {/* Submit button */}
        <button type="submit">Register</button>
      </form>
    </>
  );
};

export default Register; // Exporting the component
