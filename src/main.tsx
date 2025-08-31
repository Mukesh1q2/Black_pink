
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { initializeStore } from './store';

console.log('main.tsx: Initializing store...');
initializeStore();
console.log('main.tsx: Store initialized. Mounting React...');
const rootEl = document.getElementById('root');
if (!rootEl) {
  console.error('main.tsx: No root element found!');
} else {
  try {
    createRoot(rootEl).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
    console.log('main.tsx: React mounted.');
  } catch (err) {
    console.error('main.tsx: Error mounting React:', err);
    rootEl.innerHTML = `<div style='color:red;padding:2rem;text-align:center'><h2>Fatal Error</h2><pre>${err?.toString()}</pre></div>`;
  }
}
