import React, { lazy, Suspense} from "react";
import { Routes, Route, Link } from "react-router-dom"; // Importing routing components from React Router
import Home from "./components/Home";       // Importing the Home page component
import "./App.css";                         // Importing the CSS for styling
import ProtectedRoute from "./components/ProtectedRoute";

// Lazy load components
const Login = lazy(() => import("./components/Login"));
const Register = lazy(() => import("./components/Register"));
const Profile = lazy(() => import("./components/Profile"));

const App = () => {  // Root App component
  return (
    <>
      {/* Navigation bar with links */}
      <nav>
        {/* Linking components change the URL without reloading the page */}
        <Link to="/">Home | </Link>{' '}      
        <Link to="/login">Login | </Link>{' '}        
        <Link to="/register">Register | </Link>{' '}
        <Link to="/profile">Profile</Link>
      </nav>

      {/* Suspense will show fallback UI (loading...) while lazy-loaded components download */}
      <Suspense fallback={<div>Loading...</div>}>
      
      
      {/* Routes component defines all the route paths and their corresponding components */}
  
      <Routes>
        {/* Each Route maps a URL path to a component */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* protected route for profile page, the protectroute wrapper checks if user is allowed or not*/}
        <Route path="/profile" element={
          <ProtectedRoute>
          <Profile/>
          </ProtectedRoute>}  />
      </Routes>
      </Suspense>
     
    </>
  );
};

export default App;
