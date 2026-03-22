// c:/Users/DG/Desktop/chat-web/src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  // Use StrictMode carefully as it calls some effects twice in dev
  // In real-time socket apps this might cause multiple connections, 
  // but it's fine with our singletone socket design.
  <StrictMode>
    <App />
  </StrictMode>,
)
