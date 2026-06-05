import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './storage.js'; // installs window.storage shim before App mounts

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
