import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import './app/styles/reset.css';
import './app/styles/tokens.css';
import './app/styles/base.css';

const container = document.getElementById('root');

if (container === null) {
  throw new Error('The #root container is missing from index.html.');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
