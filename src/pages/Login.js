import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    contrasena: ''
  });
  const [rememberMe, setRememberMe] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login:', formData);
    // integrar api
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <div style={{ flex: 1, marginTop: '52px' }}>
        <div className="split-screen">
          {/* Columna Izquierda */}
          <div className="split-left" style={{ backgroundImage: 'url(/img-1_pemex.jpg)' }}>
            <h1 className="split-left-content">REDVER</h1>
          </div>

          {/* Columna Derecha */}
          <div className="split-right">
            <div className="form-container fade-in">
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 className="title text-primary" style={{ marginBottom: '0.5rem' }}>
                  ¡Bienvenido!
                </h2>
                <p className="text-gray">
                  Ingresa tu cuenta y contraseña para acceder
                  <br />a la plataforma de REDVER
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label className="label text-primary">Correo Electrónico</label>
                  <div className="control has-icons-right">
                    <input
                      className="input"
                      type="email"
                      name="email"
                      placeholder="Correo Electrónico"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <span className="icon is-small is-right">
                      <i className="fas fa-user"></i>
                    </span>
                  </div>
                </div>

                <div className="field">
                  <label className="label text-primary">Contraseña</label>
                  <div className="control has-icons-right">
                    <input
                      className="input"
                      type="password"
                      name="contrasena"
                      placeholder="Contraseña"
                      value={formData.contrasena}
                      onChange={handleChange}
                      required
                    />
                    <span className="icon is-small is-right">
                      <i className="fas fa-lock"></i>
                    </span>
                  </div>
                </div>

                <div className="field">
                  <label className="checkbox">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span className="text-gray">Recordarme</span>
                  </label>
                </div>

                <div className="field">
                  <button className="button is-fullwidth button-secondary" type="submit">
                    INICIAR
                  </button>
                </div>

                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                  <Link to="/recuperar" className="text-secondary">
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
