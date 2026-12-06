import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const isExtensionError = (err: unknown, filename?: string): boolean => {
  if (typeof filename === 'string' && filename.startsWith('chrome-extension://')) {
    return true;
  }
  const message =
    typeof err === 'string'
      ? err
      : err && typeof err === 'object' && 'message' in err
        ? String((err as { message?: unknown }).message ?? '')
        : '';
  const stack =
    err && typeof err === 'object' && 'stack' in err
      ? String((err as { stack?: unknown }).stack ?? '')
      : '';
  return (
    message.includes('Failed to connect to MetaMask') ||
    stack.includes('chrome-extension://')
  );
};

window.addEventListener(
  'error',
  (event) => {
    if (isExtensionError(event.error ?? event.message, event.filename)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);

window.addEventListener(
  'unhandledrejection',
  (event) => {
    if (isExtensionError(event.reason)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);

createRoot(document.getElementById('root')!).render(<App />);
