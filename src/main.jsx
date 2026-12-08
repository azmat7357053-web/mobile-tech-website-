import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

const app = import.meta.env.PROD
  ? <HashRouter><App /></HashRouter>
  : <BrowserRouter><App /></BrowserRouter>;

createRoot(document.getElementById('root')).render(app);
