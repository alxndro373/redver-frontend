import React from 'react';

const Footer = () => {
  return (
    <footer className="footer footer-custom">
      <div className="container">
        <div className="columns">
          <div className="column is-2">
            <p className="has-text-weight-bold">Inicio</p>
          </div>
          <div className="column is-2">
            <p className="has-text-weight-bold">Estadísticas</p>
          </div>
          <div className="column is-2">
            <p className="has-text-weight-bold">Reporta ciudadana</p>
          </div>
          <div className="column is-2">
            <p className="has-text-weight-bold">Aviso de privacidad</p>
          </div>
          <div className="column is-2">
            <p className="has-text-weight-bold">Manual para el ciudadano</p>
          </div>
          <div className="column is-2">
            <p className="has-text-weight-bold">Términos y condiciones</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
