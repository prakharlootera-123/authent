import React from 'react';
import ReactDOM from 'react-dom/client'; // Make sure this line is exactly like this
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import "./App.css";
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);