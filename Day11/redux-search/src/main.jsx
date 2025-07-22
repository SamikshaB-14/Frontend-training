import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // optional styling

// This is the Vite entry point. It renders the React app.
// React.StrictMode helps highlight potential issues in development.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
