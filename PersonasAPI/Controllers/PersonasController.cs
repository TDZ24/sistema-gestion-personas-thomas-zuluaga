using Microsoft.AspNetCore.Mvc;
using PersonasAPI.Models;
using PersonasAPI.Repositories;
using FluentValidation;

namespace PersonasAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PersonasController : ControllerBase
    {
        private readonly IPersonaRepository _repository;
        private readonly IValidator<Persona> _validator;

        public PersonasController(IPersonaRepository repository, IValidator<Persona> validator)
        {
            _repository = repository;
            _validator = validator;
        }

        // GET: api/personas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Persona>>> ObtenerTodas()
        {
            var personas = await _repository.ObtenerTodas();
            return Ok(personas);
        }

        // GET: api/personas/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Persona>> ObtenerPorId(int id)
        {
            var persona = await _repository.ObtenerPorId(id);
            if (persona == null)
                return NotFound(new { mensaje = "Persona no encontrada" });

            return Ok(persona);
        }

        // GET: api/personas/buscar?nombre=juan
        [HttpGet("buscar")]
        public async Task<ActionResult<IEnumerable<Persona>>> BuscarPorNombre([FromQuery] string nombre)
        {
            if (string.IsNullOrWhiteSpace(nombre))
                return BadRequest(new { mensaje = "El nombre de búsqueda es requerido" });

            var personas = await _repository.BuscarPorNombre(nombre);
            return Ok(personas);
        }

        // POST: api/personas
        [HttpPost]
        public async Task<ActionResult<Persona>> Crear([FromBody] Persona persona)
        {
            var validationResult = await _validator.ValidateAsync(persona);
            if (!validationResult.IsValid)
            {
                return BadRequest(new
                {
                    errores = validationResult.Errors.Select(e => new
                    {
                        campo = e.PropertyName,
                        mensaje = e.ErrorMessage
                    })
                });
            }

            var personaCreada = await _repository.Crear(persona);
            return CreatedAtAction(nameof(ObtenerPorId), new { id = personaCreada.Id }, personaCreada);
        }

        // PUT: api/personas/5
        [HttpPut("{id}")]
        public async Task<ActionResult<Persona>> Actualizar(int id, [FromBody] Persona persona)
        {
            var validationResult = await _validator.ValidateAsync(persona);
            if (!validationResult.IsValid)
            {
                return BadRequest(new
                {
                    errores = validationResult.Errors.Select(e => new
                    {
                        campo = e.PropertyName,
                        mensaje = e.ErrorMessage
                    })
                });
            }

            var personaActualizada = await _repository.Actualizar(id, persona);
            if (personaActualizada == null)
                return NotFound(new { mensaje = "Persona no encontrada" });

            return Ok(personaActualizada);
        }

        // DELETE: api/personas/5
        [HttpDelete("{id}")]
        public async Task<ActionResult> Eliminar(int id)
        {
            var eliminado = await _repository.Eliminar(id);
            if (!eliminado)
                return NotFound(new { mensaje = "Persona no encontrada" });

            return NoContent();
        }
    }
}