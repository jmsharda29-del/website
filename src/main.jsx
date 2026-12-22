import { createRoot } from 'react-dom/client';
import App from './App';
import { LangProvider } from './lib/i18n';
import { initPersist } from './lib/persist';
import './styles/index.css';

function start(data) {
  initPersist(data);
  createRoot(document.getElementById('root')).render(
    <LangProvider>
      <App />
    </LangProvider>
  );
}

// Inside the Claude artifact viewer, restore values after a reload; elsewhere just start.
const hot = window.claude?.hot;
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
