import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const root = document.getElementById('root');
const path = window.location.pathname.replace(/\/+$/, '') || '/';
const app = <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>;

if (root.dataset.prerenderedPath === path) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
