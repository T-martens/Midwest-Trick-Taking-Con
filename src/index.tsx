import React from 'react';
import { createRoot } from 'react-dom/client';
// global styles load before App so component styles come after them in the bundle
import './styles/tokens.css';
import './styles/base.css';
import './styles/index.scss';
import App from './App';

const container = document.getElementById('root');
if (!container) {
  throw new Error("Root element with id 'root' not found");
}

const root = createRoot(container);
root.render(
  <React.StrictMode>
    <div className="app">
      <App />
    </div>
  </React.StrictMode>
);
