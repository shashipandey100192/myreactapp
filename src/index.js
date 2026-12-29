import React from 'react';
import ReactDOM from 'react-dom/client';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "./output.css";

import "./pages/style.css";
import Aboutpage from './pages/About';
import { Xyz } from './pages/About';
import Contact from './pages/Contact';
import Statemanagement from './pages/Statemanagement';
import Mypage from './pages/Mypage';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

    <Aboutpage></Aboutpage>
    <Xyz></Xyz>
    <Contact></Contact>
    <Statemanagement></Statemanagement>
    <Mypage></Mypage>

  </React.StrictMode>
);

