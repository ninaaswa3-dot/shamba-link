import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { useAppStore } from './store/useAppStore';
import { verifySignature } from './utils/blockchain';

if (typeof window !== 'undefined') {
  (window as any).useAppStore = useAppStore;
  (window as any).verifySignature = verifySignature;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

