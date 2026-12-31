import React from 'react';
import ReactDOM from 'react-dom/client';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "./apps/css/global.css";
import Welcomepage from './apps/Welcomepage';
import Userlayoutpage from './apps/modules/users/dashboard/Userlayoutpage';
import Adminlayoutpage from './apps/modules/admin/dashboard/Adminlayoutpage';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='' element={<Welcomepage/>}></Route>
        <Route path='users' element={<Userlayoutpage/>}></Route>
         <Route path='admin' element={<Adminlayoutpage/>}></Route>


      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

