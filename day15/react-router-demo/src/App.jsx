import React from "react";
import { Routes, Route, Link } from "react-router-dom"; // Importing routing components from React Router
import Home from "./components/Home";       // Importing the Home page component
import Login from "./components/Login";     // Importing the Login page component
import Register from "./components/Register"; // Importing the Register page component
import "./App.css";                         // Importing the CSS for styling
import ErrorBoundary from "./components/ErrorBoundary";

const App = () => {  // Root App component
  return (
    <>
      {/* Navigation bar with links */}
      <nav>
        {/* Link components change the URL without reloading the page */}
        <Link to="/">Home | </Link>       
        <Link to="/login">Login |</Link>        
        <Link to="/register">Register</Link>
      </nav>

      {/* Routes component defines all the route paths and their corresponding components */}
      <ErrorBoundary>
      <Routes>
        {/* Each Route maps a URL path to a component */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      </ErrorBoundary>
    </>
  );
};

export default App;
