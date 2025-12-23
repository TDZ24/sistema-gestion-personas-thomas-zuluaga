import { useState } from 'react';
import { personaService } from '../services/personaService';

const BuscadorPersonas = () => {
  const [termino, setTermino] = useState('');
  const [resultados, setResultados] = useState([]);
  const [buscando, setBuscando] = useState(false);

  const buscar = async (e) => {
    e.preventDefault();
    if (!termino.trim()) {
      alert('Ingresa un nombre para buscar');
      return;
    }

    setBuscando(true);
    try {
      const personas = await personaService.buscarPorNombre(termino);
      setResultados(personas);
    } catch (error) {
      alert('Error al buscar personas');
      setResultados([]);
    } finally {
      setBuscando(false);
    }
  };

  return (
    <div style={{ 
      padding: '20px', 
      maxWidth: '100%',
      margin: '0 auto',
      backgroundColor: 'white',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ color: '#2c3e50', marginBottom: '20px' }}>🔍 Buscar Personas</h3>
      <form onSubmit={buscar} style={{ display: 'flex', gap: '10px', marginBottom: '25px', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={termino}
          onChange={(e) => setTermino(e.target.value)}
          placeholder="Buscar por nombre o apellido..."
          style={{
            flex: 1,
            minWidth: '200px',
            padding: '12px',
            border: '1px solid #bdc3c7',
            borderRadius: '6px',
            fontSize: '1rem',
            color: '#2c3e50',
            backgroundColor: '#ffffff'
          }}
        />
        <button
          type="submit"
          disabled={buscando}
          style={{
            padding: '12px 25px',
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: buscando ? 'not-allowed' : 'pointer',
            fontSize: '1rem',
            fontWeight: '600',
            opacity: buscando ? 0.6 : 1,
            transition: 'background-color 0.3s'
          }}
          onMouseOver={(e) => !buscando && (e.target.style.backgroundColor = '#229954')}
          onMouseOut={(e) => !buscando && (e.target.style.backgroundColor = '#27ae60')}
        >
          {buscando ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {resultados.length > 0 && (
        <div>
          <h4 style={{ color: '#34495e', marginBottom: '15px' }}>
            Resultados ({resultados.length}):
          </h4>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#34495e', color: 'white' }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.95rem' }}>Nombre</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.95rem' }}>Apellido</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.95rem' }}>Correo</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.95rem' }}>Documento</th>
                </tr>
              </thead>
              <tbody>
                {resultados.map((persona, index) => (
                  <tr key={persona.id} style={{ 
                    backgroundColor: index % 2 === 0 ? '#ecf0f1' : 'white',
                    borderBottom: '1px solid #bdc3c7'
                  }}>
                    <td style={{ padding: '12px', color: '#2c3e50' }}>{persona.nombre}</td>
                    <td style={{ padding: '12px', color: '#2c3e50' }}>{persona.apellido}</td>
                    <td style={{ padding: '12px', color: '#2c3e50' }}>{persona.correo}</td>
                    <td style={{ padding: '12px', color: '#2c3e50' }}>{persona.documento}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {resultados.length === 0 && termino && !buscando && (
        <p style={{ color: '#7f8c8d', textAlign: 'center', padding: '20px' }}>
          No se encontraron resultados para "{termino}"
        </p>
      )}
    </div>
  );
};

export default BuscadorPersonas;