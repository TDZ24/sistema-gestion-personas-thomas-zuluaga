using PersonasAPI.Models;

namespace PersonasAPI.Repositories
{
    public class PersonaRepository : IPersonaRepository
    {
        private readonly List<Persona> _personas = new();
        private int _nextId = 1;

        public PersonaRepository()
        {
            // Datos de ejemplo
            _personas.Add(new Persona
            {
                Id = _nextId++,
                Nombre = "Juan",
                Apellido = "Pérez",
                Correo = "juan@example.com",
                Documento = "12345678"
            });
            _personas.Add(new Persona
            {
                Id = _nextId++,
                Nombre = "María",
                Apellido = "González",
                Correo = "maria@example.com",
                Documento = "87654321"
            });
        }

        public Task<IEnumerable<Persona>> ObtenerTodas()
        {
            return Task.FromResult<IEnumerable<Persona>>(_personas);
        }

        public Task<Persona?> ObtenerPorId(int id)
        {
            var persona = _personas.FirstOrDefault(p => p.Id == id);
            return Task.FromResult(persona);
        }

        public Task<IEnumerable<Persona>> BuscarPorNombre(string nombre)
        {
            var resultados = _personas.Where(p =>
                p.Nombre.Contains(nombre, StringComparison.OrdinalIgnoreCase) ||
                p.Apellido.Contains(nombre, StringComparison.OrdinalIgnoreCase)
            ).ToList();
            return Task.FromResult<IEnumerable<Persona>>(resultados);
        }

        public Task<Persona> Crear(Persona persona)
        {
            persona.Id = _nextId++;
            _personas.Add(persona);
            return Task.FromResult(persona);
        }

        public Task<Persona?> Actualizar(int id, Persona persona)
        {
            var personaExistente = _personas.FirstOrDefault(p => p.Id == id);
            if (personaExistente == null)
                return Task.FromResult<Persona?>(null);

            personaExistente.Nombre = persona.Nombre;
            personaExistente.Apellido = persona.Apellido;
            personaExistente.Correo = persona.Correo;
            personaExistente.Documento = persona.Documento;
            personaExistente.Telefono = persona.Telefono;
            personaExistente.Direccion = persona.Direccion;

            return Task.FromResult<Persona?>(personaExistente);
        }

        public Task<bool> Eliminar(int id)
        {
            var persona = _personas.FirstOrDefault(p => p.Id == id);
            if (persona == null)
                return Task.FromResult(false);

            _personas.Remove(persona);
            return Task.FromResult(true);
        }
    }
}