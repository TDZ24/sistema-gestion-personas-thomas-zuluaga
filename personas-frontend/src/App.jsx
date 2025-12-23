import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import FormularioA from './pages/FormularioA';
import FormularioB from './pages/FormularioB';
import ListadoConsolidado from './components/ListadoConsolidado';
import BuscadorPersonas from './components/BuscadorPersonas';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
        {/* Navegación */}
        <nav style={{
          backgroundColor: '#2c3e50',
          padding: '15px 20px',
          marginBottom: '30px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{ 
            maxWidth: '100%',
            margin: '0 auto', 
            display: 'flex', 
            gap: '15px',
            flexWrap: 'wrap',
            padding: '0 20px'
          }}>
            <Link
              to="/"
              style={{
                color: 'white',
                textDecoration: 'none',
                padding: '10px 20px',
                backgroundColor: '#3498db',
                borderRadius: '6px',
                fontWeight: '500',
                transition: 'background-color 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#2980b9'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#3498db'}
            >
              🏠 Inicio
            </Link>
            <Link
              to="/formulario-a"
              style={{
                color: 'white',
                textDecoration: 'none',
                padding: '10px 20px',
                backgroundColor: '#27ae60',
                borderRadius: '6px',
                fontWeight: '500',
                transition: 'background-color 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#229954'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#27ae60'}
            >
              ➕ Agregar Persona
            </Link>
            <Link
              to="/formulario-b"
              style={{
                color: 'white',
                textDecoration: 'none',
                padding: '10px 20px',
                backgroundColor: '#16a085',
                borderRadius: '6px',
                fontWeight: '500',
                transition: 'background-color 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#138d75'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#16a085'}
            >
              📝 Agregar con Más Datos
            </Link>
            <Link
              to="/listado"
              style={{
                color: '#2c3e50',
                textDecoration: 'none',
                padding: '10px 20px',
                backgroundColor: '#f39c12',
                borderRadius: '6px',
                fontWeight: '500',
                transition: 'background-color 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#e67e22'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#f39c12'}
            >
              📋 Ver Listado
            </Link>
          </div>
        </nav>

        {/* Contenido Principal */}
        <div style={{ padding: '0 20px' }}>
          <Routes>
            <Route path="/" element={
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <h1 style={{ color: '#2c3e50', fontSize: '2.5rem', marginBottom: '10px' }}>
                  🎯 Sistema de Gestión de Personas
                </h1>
                <p style={{ fontSize: '1.2rem', color: '#7f8c8d', marginTop: '10px', marginBottom: '40px' }}>
                  Utiliza el menú superior para navegar entre las diferentes secciones
                </p>
                <BuscadorPersonas />
              </div>
            } />
            <Route path="/formulario-a" element={<FormularioA />} />
            <Route path="/formulario-b" element={<FormularioB />} />
            <Route path="/listado" element={<ListadoConsolidado />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;