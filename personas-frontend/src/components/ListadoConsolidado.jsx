import { useState, useEffect } from 'react';
import { personaService } from '../services/personaService';

const ListadoConsolidado = () => {
  const [personas, setPersonas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [notificacion, setNotificacion] = useState(null);

  useEffect(() => {
    cargarPersonas();
  }, []);

  const mostrarNotificacion = (tipo, mensaje) => {
    setNotificacion({ tipo, mensaje });
    setTimeout(() => setNotificacion(null), 3000);
  };

  const cargarPersonas = async () => {
    setCargando(true);
    try {
      const data = await personaService.obtenerTodas();
      setPersonas(data);
    } catch (error) {
      mostrarNotificacion('error', '❌ Error al cargar personas');
    } finally {
      setCargando(false);
    }
  };

  const eliminar = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta persona?')) {
      try {
        await personaService.eliminar(id);
        mostrarNotificacion('exito', '✅ Persona eliminada exitosamente');
        cargarPersonas();
      } catch (error) {
        mostrarNotificacion('error', '❌ Error al eliminar persona');
      }
    }
  };

  if (cargando) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '60px',
        color: '#7f8c8d',
        fontSize: '1.2rem'
      }}>
        ⏳ Cargando personas...
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#2c3e50', marginBottom: '10px' }}>📋 Listado Consolidado de Personas</h2>
        <p style={{ color: '#7f8c8d', marginBottom: '20px' }}>
          Total: <strong style={{ color: '#27ae60' }}>{personas.length}</strong> personas registradas
        </p>

        {/* Notificación */}
        {notificacion && (
          <div style={{
            padding: '15px 20px',
            marginBottom: '20px',
            borderRadius: '8px',
            backgroundColor: notificacion.tipo === 'exito' ? '#d4edda' : '#f8d7da',
            border: `1px solid ${notificacion.tipo === 'exito' ? '#c3e6cb' : '#f5c6cb'}`,
            color: notificacion.tipo === 'exito' ? '#155724' : '#721c24',
            fontSize: '1rem',
            fontWeight: '500',
            animation: 'slideIn 0.3s ease-out'
          }}>
            {notificacion.mensaje}
          </div>
        )}
        
        <button
          onClick={cargarPersonas}
          style={{
            padding: '10px 20px',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            marginBottom: '25px',
            fontSize: '1rem',
            fontWeight: '500',
            transition: 'background-color 0.3s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#2980b9'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#3498db'}
        >
          🔄 Actualizar Listado
        </button>

        {personas.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            backgroundColor: '#ecf0f1',
            borderRadius: '8px',
            color: '#7f8c8d'
          }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '10px' }}>📭 No hay personas registradas</p>
            <p>Comienza agregando personas usando los formularios</p>
          </div>
        ) : (
          <div style={{
            width: '100%',
            overflowX: 'auto'
          }}>
            <table style={{ width: '100%', minWidth: '900px', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#34495e', color: 'white' }}>
                  <th style={{ padding: '14px', fontSize: '0.95rem' }}>ID</th>
                  <th style={{ padding: '14px', textAlign: 'left', fontSize: '0.95rem' }}>Nombre</th>
                  <th style={{ padding: '14px', textAlign: 'left', fontSize: '0.95rem' }}>Apellido</th>
                  <th style={{ padding: '14px', textAlign: 'left', fontSize: '0.95rem' }}>Correo</th>
                  <th style={{ padding: '14px', textAlign: 'left', fontSize: '0.95rem' }}>Documento</th>
                  <th style={{ padding: '14px', textAlign: 'left', fontSize: '0.95rem' }}>Teléfono</th>
                  <th style={{ padding: '14px', textAlign: 'left', fontSize: '0.95rem' }}>Dirección</th>
                  <th style={{ padding: '14px', textAlign: 'center', fontSize: '0.95rem' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {personas.map((persona, index) => (
                  <tr key={persona.id} style={{ 
                    backgroundColor: index % 2 === 0 ? '#ecf0f1' : 'white',
                    borderBottom: '1px solid #bdc3c7'
                  }}>
                    <td style={{ padding: '12px', textAlign: 'center', color: '#2c3e50', fontWeight: '600' }}>
                      {persona.id}
                    </td>
                    <td style={{ padding: '12px', color: '#2c3e50' }}>{persona.nombre}</td>
                    <td style={{ padding: '12px', color: '#2c3e50' }}>{persona.apellido}</td>
                    <td style={{ padding: '12px', color: '#2c3e50' }}>{persona.correo}</td>
                    <td style={{ padding: '12px', color: '#2c3e50' }}>{persona.documento}</td>
                    <td style={{ padding: '12px', color: '#7f8c8d' }}>{persona.telefono || '-'}</td>
                    <td style={{ padding: '12px', color: '#7f8c8d' }}>{persona.direccion || '-'}</td>
                    <td style={{ padding: '12px', textAlign: 'center' }}>
                      <button
                        onClick={() => eliminar(persona.id)}
                        style={{
                          padding: '6px 14px',
                          backgroundColor: '#e74c3c',
                          color: 'white',
                          border: 'none',
                          borderRadius: '5px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '500',
                          transition: 'background-color 0.3s'
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#c0392b'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#e74c3c'}
                      >
                        🗑️ Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

export default ListadoConsolidado;