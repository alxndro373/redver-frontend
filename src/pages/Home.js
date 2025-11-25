import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div>
      <Navbar />

      <section 
        className="hero is-medium hero-custom" 
        style={{ 
          marginTop: '52px', 
          backgroundImage: 'url(/img-2_alt.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          minHeight: '450px'
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-body" style={{ position: 'relative', zIndex: 1, padding: '4rem 1.5rem' }}>
          <div className="container hero-content">
            <h1 className="title has-text-centered has-text-white" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
              REDVER
            </h1>
            <p className="subtitle has-text-centered has-text-white" style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
              Te damos la bienvenida al portal REDVER, donde podrás realizar tus reportes
              de manera rápida, ágil y sencilla.
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: '#f5f5f5', position: 'relative', overflow: 'hidden', padding: '4rem 1.5rem' }}>
        <div className="decoration-left"></div>

        <div className="decoration-right"></div>

        <div className="decoration-dots">
          {[...Array(12)].map((_, i) => (
            <span key={i}></span>
          ))}
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="title" style={{ color: '#003366', fontSize: '2rem', marginBottom: '1.5rem' }}>
              Sistema de reportes urbanos
            </h2>
            <p className="content" style={{ fontSize: '1.1rem', color: '#4a4a4a', marginBottom: '2rem' }}>
              Puedes reportar cualquier incidencia urbana que se te presente en el camino a tu trabajo, escuela u hogar.
            </p>
            <Link to="/nuevo-reporte" className="button is-medium button-primary" style={{ paddingLeft: '3rem', paddingRight: '3rem' }}>
              REPORTAR
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
