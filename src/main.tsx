import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './styles/index.css';

// Mostrar errores no capturados en la UI para depuración (evita pantalla en blanco)
function showErrorOverlay(message: string) {
  try {
    const root = document.getElementById('root');
    if (root) {
      root.innerHTML = `<div style="background:#1a1f3a;color:#f8d49d;padding:20px;font-family:monospace;"><h2 style="color:#ffd7a6;">Error de la aplicación</h2><pre style="white-space:pre-wrap;">${message}</pre></div>`;
    }
  } catch (e) {
    // no-op
  }
}

window.addEventListener('error', (ev) => {
  const msg = (ev && ev.error && ev.error.stack) ? ev.error.stack : (ev && ev.message) || 'Unknown error';
  showErrorOverlay(String(msg));
});

window.addEventListener('unhandledrejection', (ev) => {
  const reason = (ev && (ev as any).reason) || 'Unhandled promise rejection';
  showErrorOverlay(String(reason));
});

console.log('Booting App...');

try {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
} catch (e) {
  showErrorOverlay(String(e));
}
