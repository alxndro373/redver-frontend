import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

//paginas
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import NuevoReporte from './Reportes/pages/NuevoReporte';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/nuevo-reporte" element={<NuevoReporte />} />
      </Routes>
    </Router>
  );
}

export default App;
