import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { isGoogleTranslateActive, watchForGoogleTranslate } from './lib/translate';

// Osserva il DOM fin da prima del primo render: quando Google Translate
// tocca la pagina, il flag viene impostato (senza setState e senza
// scrivere nel DOM) e il prossimo tick dei timer lo vede e si ferma.
watchForGoogleTranslate();

if (typeof document !== 'undefined' && !isGoogleTranslateActive()) {
  document.documentElement.lang = 'it';
  document.documentElement.setAttribute('lang', 'it');
}

createRoot(document.getElementById('root')!).render(<App />);
