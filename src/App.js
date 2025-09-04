import React, { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {

  HomePage,

} from "./routes/Routes.js";


import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";





const App = () => {



  useEffect(() => {
  
  }, []);

  return (
    <BrowserRouter>
     
      <Routes>
        <Route path="/" element={<HomePage />} />
       
      </Routes>
      <ToastContainer
        position="bottom-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </BrowserRouter>
  );
};

export default App;
