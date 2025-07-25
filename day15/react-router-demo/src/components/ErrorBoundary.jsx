import React from "react";

// error boundary will catch errors in children component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    // Update state so fallback UI is shown
    return { hasError: true, errorMessage: error.message };
  }

  componentDidCatch(error, errorInfo) {
    // log error to a service
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: "red", padding: "20px" }}>
          <h2>Something went wrong.</h2>
          <p>{this.state.errorMessage}</p>
        </div>
      );
    }

    return this.props.children; // renders wrapped components normally 
  }
}

export default ErrorBoundary;
// react only supports error boundary lifecycle method in class component
// for static getDerivedStateFromError and componentDidCatch 
// these lifecycle methods dont exist in functional component and we don't have hook based api for error boundaries.
// because hooks can't catch errors in rendering phase - they only run after rendering 