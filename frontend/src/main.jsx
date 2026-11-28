import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MedicAppProvider } from './context/MedicAppContext';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MedicAppProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MedicAppProvider>
  </React.StrictMode>
);
