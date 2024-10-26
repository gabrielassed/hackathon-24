import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CustomProvider } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';
import ptBR from 'rsuite/locales/pt_BR';
import App from './App.jsx';
import './globals.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CustomProvider locale={ptBR} theme="dark">
      <App />
    </CustomProvider>
  </StrictMode>,
)
