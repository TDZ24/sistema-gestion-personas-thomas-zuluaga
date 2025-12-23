import { useState } from 'react';

const FormularioBase = ({ campos, onSubmit, titulo }) => {
  const [formData, setFormData] = useState(
    campos.reduce((acc, campo) => ({ ...acc, [campo.name]: '' }), {})
  );
  const [errores, setErrores] = useState({});
  const [notificacion, setNotificacion] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: '' }));
    }
  };

  const mostrarNotificacion = (tipo, mensaje) => {
    setNotificacion({ tipo, mensaje });
    setTimeout(() => setNotificacion(null), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrores({});
    
    try {
      await onSubmit(formData);
      setFormData(campos.reduce((acc, campo) => ({ ...acc, [campo.name]: '' }), {}));
      mostrarNotificacion('exito', '✅ Persona guardada exitosamente');
    } catch (error) {
      if (error.response?.data?.errores) {
        const erroresAPI = {};
        error.response.data.errores.forEach(err => {
          erroresAPI[err.campo.toLowerCase()] = err.mensaje;
        });
        setErrores(erroresAPI);
        mostrarNotificacion('error', '❌ Por favor corrige los errores en el formulario');
      } else {
        mostrarNotificacion('error', '❌ Error al guardar la persona. Intenta de nuevo.');
      }
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ color: '#2c3e50', marginBottom: '20px', fontSize: '1.8rem' }}>{titulo}</h2>
      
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

      <form onSubmit={handleSubmit} style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px',
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        {campos.map((campo) => (
          <div key={campo.name}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#34495e',
              fontSize: '0.95rem'
            }}>
              {campo.label}:
            </label>
            <input
              type={campo.type || 'text'}
              name={campo.name}
              value={formData[campo.name]}
              onChange={handleChange}
              required={campo.required !== false}
              style={{
                width: '100%',
                padding: '12px',
                border: errores[campo.name] ? '2px solid #e74c3c' : '1px solid #bdc3c7',
                borderRadius: '6px',
                fontSize: '1rem',
                color: '#2c3e50',
                backgroundColor: '#fff',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => {
                if (!errores[campo.name]) {
                  e.target.style.borderColor = '#3498db';
                }
              }}
              onBlur={(e) => {
                if (!errores[campo.name]) {
                  e.target.style.borderColor = '#bdc3c7';
                }
              }}
            />
            {errores[campo.name] && (
              <span style={{ 
                color: '#e74c3c', 
                fontSize: '0.85rem',
                marginTop: '5px',
                display: 'block'
              }}>
                {errores[campo.name]}
              </span>
            )}
          </div>
        ))}
        <button
          type="submit"
          style={{
            padding: '14px',
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '1.1rem',
            fontWeight: '600',
            transition: 'background-color 0.3s',
            marginTop: '10px'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#229954'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#27ae60'}
        >
          💾 Guardar Persona
        </button>
      </form>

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
          
          @media (max-width: 768px) {
            form {
              padding: 20px !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default FormularioBase;