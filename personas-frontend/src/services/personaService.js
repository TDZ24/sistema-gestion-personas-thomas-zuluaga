import axios from 'axios';

const API_URL = 'http://localhost:5010/api/personas';

export const personaService = {
  // Obtener todas las personas
  obtenerTodas: async () => {
    const response = await axios.get(API_URL);
    return response.data;
  },

  // Obtener persona por ID
  obtenerPorId: async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  // Buscar personas por nombre
  buscarPorNombre: async (nombre) => {
    const response = await axios.get(`${API_URL}/buscar?nombre=${nombre}`);
    return response.data;
  },

  // Crear persona
  crear: async (persona) => {
    const response = await axios.post(API_URL, persona);
    return response.data;
  },

  // Actualizar persona
  actualizar: async (id, persona) => {
    const response = await axios.put(`${API_URL}/${id}`, persona);
    return response.data;
  },

  // Eliminar persona
  eliminar: async (id) => {
    await axios.delete(`${API_URL}/${id}`);
  }
};