import React, { lazy} from "react";
import { Routes, Route, Link } from "react-router-dom"; // Importing routing components from React Router
import Home from "./components/Home";       // Importing the Home page component
import "./App.css";                         // Importing the CSS for styling
// import ErrorBoundary from "./components/ErrorBoundary";
import Profile from "./components/Profile";

// Lazy load components
const Login = lazy(() => import("./components/Login"));
const Register = lazy(() => import("./components/Register"));
// const Profile = lazy(() => import("./components/Profile"));

const App = () => {  // Root App component
  return (
    <>
      {/* Navigation bar with links */}
      <nav>
        {/* Link components change the URL without reloading the page */}
        <Link to="/">Home | </Link>{' '}      
        <Link to="/login">Login | </Link>{' '}        
        <Link to="/register">Register | </Link>{' '}
        <Link to="/profile">Profile</Link>
      </nav>

      {/* Routes component defines all the route paths and their corresponding components */}
    
      <Routes>
        {/* Each Route maps a URL path to a component */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile/>}  />
      </Routes>
     
    </>
  );
};

export default App;
