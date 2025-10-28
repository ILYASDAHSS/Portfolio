import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import Navbar from './components/Navbar';
import { BrowserRouter } from 'react-router-dom';
import Main from './components/Main';
import Project from './components/Project';
import Services from './components/Services';
import AboutMe from './components/About-me';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Navbar />
      <Main />
      <Project />
      <Services />
      <AboutMe />
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
