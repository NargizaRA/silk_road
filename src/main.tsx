import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { CmsProvider } from '@/context/CmsContext';
import { LanguageProvider } from '@/i18n/LanguageContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CmsProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </CmsProvider>
  </React.StrictMode>,
);
