import { createRoot } from 'react-dom/client';
import { CustomProvider } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';
import ptBR from 'rsuite/locales/pt_BR';
import App from './App.jsx';
import './globals.css';

createRoot(document.getElementById('root')).render(
  <CustomProvider locale={ptBR} theme="dark">
    <App />
  </CustomProvider>
);
