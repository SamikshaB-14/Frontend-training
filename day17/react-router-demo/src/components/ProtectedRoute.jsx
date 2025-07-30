import React from "react";
import { Navigate } from "react-router-dom";

/*
 * Protected Route: A wrapper to restrict access to certain routes.
 - If localStorage has formData (user registered), children are shown.
 - If not, user is redirected to /register.
 */
const ProtectedRoute = ({ children }) => {
  const savedData = localStorage.getItem("formData");

  if (!savedData) {
    // No data means not registered
    return <Navigate to="/register" />;
  }

  // If data exists, render the children (Profile page)
  return children;
};

export default ProtectedRoute;
