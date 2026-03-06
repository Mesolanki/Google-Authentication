import React from 'react';
import { Router, Routes, Route } from 'react-router-dom';
import Login from './Login/Login';
import Home from './Login/Home';


function App() {
  return (
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
  );
}

export default App;