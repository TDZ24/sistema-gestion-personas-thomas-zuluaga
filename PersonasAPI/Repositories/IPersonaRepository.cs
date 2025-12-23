using PersonasAPI.Models;

namespace PersonasAPI.Repositories
{
    public interface IPersonaRepository
    {
        Task<IEnumerable<Persona>> ObtenerTodas();
        Task<Persona?> ObtenerPorId(int id);
        Task<IEnumerable<Persona>> BuscarPorNombre(string nombre);
        Task<Persona> Crear(Persona persona);
        Task<Persona?> Actualizar(int id, Persona persona);
        Task<bool> Eliminar(int id);
    }
}