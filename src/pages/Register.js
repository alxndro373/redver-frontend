import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    contrasena: '',
    confirmarContrasena: ''
  });
  const [aceptaTerminos, setAceptaTerminos] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.contrasena !== formData.confirmarContrasena) {
      alert('Las contraseñas no coinciden');
      return;
    }

    if (!aceptaTerminos) {
      alert('Debes aceptar los términos y condiciones');
      return;
    }

    console.log('Registro:', formData);
    // Aqui va la integración con la API
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <div style={{ flex: 1, marginTop: '52px' }}>
        <div className="split-screen">
          {/* Columna Izquierda - Imagen */}
          <div className="split-left" style={{ backgroundImage: 'url(/img-1_pemex.jpg)' }}>
            <h1 className="split-left-content">REDVER</h1>
          </div>

          {/* Columna Derecha - Formulario */}
          <div className="split-right">
            <div className="form-container fade-in">
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 className="title text-primary" style={{ marginBottom: '0.5rem' }}>
                  Regístrate
                </h2>
                <p className="text-gray" style={{ fontSize: '0.9rem' }}>
                  ¿Ya tienes una cuenta?{' '}
                  <Link to="/login" className="text-secondary has-text-weight-bold">
                    Inicia sesión
                  </Link>
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label className="label text-primary">Correo Electrónico *</label>
                  <div className="control has-icons-right">
                    <input
                      className="input"
                      type="email"
                      name="email"
                      placeholder="usuario@gmail.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{ textTransform: 'lowercase' }}
                    />
                    <span className="icon is-small is-right">
                      <i className="fas fa-user"></i>
                    </span>
                  </div>
                  <p className="help text-light" style={{ fontSize: '0.8rem' }}>
                    Solo personas con CORREO asociado a CHIP-auto
                  </p>
                </div>

                <div className="field">
                  <label className="label text-primary">Contraseña *</label>
                  <div className="control has-icons-right">
                    <input
                      className="input"
                      type="password"
                      name="contrasena"
                      placeholder="••••••••"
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
                  <label className="label text-primary">Confirmar Contraseña *</label>
                  <div className="control has-icons-right">
                    <input
                      className="input"
                      type="password"
                      name="confirmarContrasena"
                      placeholder="••••••••"
                      value={formData.confirmarContrasena}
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
                      checked={aceptaTerminos}
                      onChange={(e) => setAceptaTerminos(e.target.checked)}
                    />
                    <span className="text-gray" style={{ fontSize: '0.9rem' }}>
                      Al registrarme estoy de acuerdo con los Términos y Condiciones y el Aviso de Privacidad
                    </span>
                  </label>
                </div>

                <div className="field">
                  <button className="button is-fullwidth button-secondary" type="submit">
                    CONTINUAR
                  </button>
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

export default Register;
