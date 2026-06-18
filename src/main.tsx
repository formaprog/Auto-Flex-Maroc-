import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { Toaster } from 'sonner';
import { LanguageProvider } from './LanguageContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster position="top-right" richColors />
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
