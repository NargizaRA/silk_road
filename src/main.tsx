import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/barlow-condensed/400.css';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/sofia-sans-condensed/400.css';
import '@fontsource/sofia-sans-condensed/500.css';
import '@fontsource/sofia-sans-condensed/600.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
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
