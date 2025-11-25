import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const NuevoReporte = () => {
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    telefono: '',
    correoElectronico: '',
    categoria: '',
    descripcion: '',
    direccion: ''
  });
  const [imagenes, setImagenes] = useState([]);
  const [aceptaPrivacidad, setAceptaPrivacidad] = useState(false);
  const [tabActivo, setTabActivo] = useState('ubicacion'); // 'ubicacion' o 'direccion'

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImagenes(files);
  };

  const obtenerUbicacion = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log('Ubicación obtenida:', position.coords);
          alert(`Ubicación obtenida: ${position.coords.latitude}, ${position.coords.longitude}`);
        },
        (error) => {
          console.error('Error al obtener ubicación:', error);
          alert('No se pudo obtener tu ubicación');
        }
      );
    } else {
      alert('Tu navegador no soporta geolocalización');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!aceptaPrivacidad) {
      alert('Debes aceptar el aviso de privacidad');
      return;
    }

    console.log('Reporte:', formData, imagenes);
    //aqui la integración con la API
    alert('Reporte enviado (demo)');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <div style={{ flex: 1, marginTop: '52px', backgroundColor: '#f5f5f5', paddingBottom: '3rem' }}>
        <section className="section">
          <div className="container">
            {/* titulo */}
            <h1 className="title has-text-centered text-light" style={{ fontSize: '2rem', letterSpacing: '3px', marginBottom: '1rem' }}>
              REDVER
            </h1>
            <h2 className="subtitle has-text-centered text-dark" style={{ fontSize: '1.5rem', marginBottom: '3rem' }}>
              Reporte ciudadano
            </h2>

            {/* formulario */}
            <form onSubmit={handleSubmit}>
              <div className="columns">
                {/* columna Izquierda */}
                <div className="column is-6">
                  <div className="box">
                    <h3 className="section-title">DATOS GENERALES</h3>

                    <div className="field">
                      <div className="control">
                        <input
                          className="input"
                          type="text"
                          name="nombreCompleto"
                          placeholder="Nombre completo"
                          value={formData.nombreCompleto}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="field">
                      <div className="control">
                        <input
                          className="input"
                          type="tel"
                          name="telefono"
                          placeholder="Teléfono"
                          value={formData.telefono}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="field">
                      <div className="control">
                        <input
                          className="input"
                          type="email"
                          name="correoElectronico"
                          placeholder="Correo electrónico"
                          value={formData.correoElectronico}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="field">
                      <div className="control">
                        <div className="select is-fullwidth">
                          <select
                            name="categoria"
                            value={formData.categoria}
                            onChange={handleChange}
                            required
                          >
                            <option value="">Seleccione el problema</option>
                            <option value="alumbrado">Alumbrado público</option>
                            <option value="baches">Baches</option>
                            <option value="limpieza">Limpieza</option>
                            <option value="agua">Agua potable</option>
                            <option value="seguridad">Seguridad</option>
                            <option value="otro">Otro</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="field">
                      <div className="control">
                        <textarea
                          className="textarea"
                          name="descripcion"
                          placeholder="Descripción"
                          rows="5"
                          value={formData.descripcion}
                          onChange={handleChange}
                          required
                        ></textarea>
                      </div>
                    </div>

                    {/* agregar imagen */}
                    <div className="field">
                      <div className="file has-name is-fullwidth file-custom">
                        <label className="file-label">
                          <input
                            className="file-input"
                            type="file"
                            name="imagenes"
                            multiple
                            accept="image/*"
                            onChange={handleImageChange}
                          />
                          <span className="file-cta">
                            <span className="file-icon">
                              <i className="fas fa-camera"></i>
                            </span>
                            <span className="file-label">Agregar imagen...</span>
                          </span>
                          <span className="file-name">
                            {imagenes.length > 0 
                              ? `${imagenes.length} imagen(es) seleccionada(s)` 
                              : 'No hay archivos seleccionados'}
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Columna Derecha */}
                <div className="column is-6">
                  <div className="box">
                    <h3 className="section-title">UBICACIÓN</h3>

                    {/* Tabs */}
                    <div className="tabs is-toggle is-fullwidth tabs-custom">
                      <ul>
                        <li className={tabActivo === 'ubicacion' ? 'is-active' : ''}>
                          <a onClick={() => setTabActivo('ubicacion')}>
                            <span>Buscar mi ubicación</span>
                          </a>
                        </li>
                        <li className={tabActivo === 'direccion' ? 'is-active' : ''}>
                          <a onClick={() => setTabActivo('direccion')}>
                            <span>Ingresa la dirección</span>
                          </a>
                        </li>
                      </ul>
                    </div>

                    {tabActivo === 'ubicacion' ? (
                      <div>
                        <button
                          type="button"
                          className="button is-fullwidth button-secondary"
                          onClick={obtenerUbicacion}
                          style={{ marginBottom: '1rem' }}
                        >
                          <span className="icon">
                            <i className="fas fa-map-marker-alt"></i>
                          </span>
                          <span>Obtener mi ubicación</span>
                        </button>
                      </div>
                    ) : (
                      <div className="field">
                        <div className="control">
                          <input
                            className="input"
                            type="text"
                            name="direccion"
                            placeholder="Ingresa la dirección completa"
                            value={formData.direccion}
                            onChange={handleChange}
                            required={tabActivo === 'direccion'}
                          />
                        </div>
                      </div>
                    )}

                    {/* Mapa placeholder */}
                    <div className="map-placeholder" style={{ marginTop: '2rem' }}>
                      <div style={{ textAlign: 'center' }}>
                        <i className="fas fa-map-marked-alt" style={{ fontSize: '3rem', marginBottom: '1rem' }}></i>
                        <p>Mapa de ubicación</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Aviso de privacidad y botón de envío */}
              <div className="box" style={{ textAlign: 'center', marginTop: '2rem' }}>
                <div className="field">
                  <label className="checkbox">
                    <input
                      type="checkbox"
                      checked={aceptaPrivacidad}
                      onChange={(e) => setAceptaPrivacidad(e.target.checked)}
                    />
                    <span className="text-gray" style={{ fontSize: '0.9rem' }}>
                      He leído el{' '}
                      <a href="/privacidad" target="_blank" className="text-secondary">
                        aviso de privacidad
                      </a>
                      . Y estoy de acuerdo en ser contactado por un reportero.
                    </span>
                  </label>
                </div>

                <button className="button is-medium button-primary" type="submit" style={{ paddingLeft: '3rem', paddingRight: '3rem', marginTop: '1rem' }}>
                  Enviar reporte
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default NuevoReporte;
