import React from 'react';
import ReactDOM from 'react-dom/client';
import "./pages/style.css";
import Aboutpage from './pages/About';
import { Xyz } from './pages/About';
import Contact from './pages/Contact';
import Statemanagement from './pages/Statemanagement';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

    <Aboutpage></Aboutpage>
    <Xyz></Xyz>
    <Contact></Contact>
    <Statemanagement></Statemanagement>

  </React.StrictMode>
);

