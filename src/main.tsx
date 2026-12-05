import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

if (typeof document !== 'undefined') {
  document.documentElement.lang = 'it';
  document.documentElement.setAttribute('lang', 'it');
}

createRoot(document.getElementById('root')!).render(<App />);
