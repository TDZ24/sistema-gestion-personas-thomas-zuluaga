using FluentValidation;
using PersonasAPI.Models;

namespace PersonasAPI.Validators
{
    public class PersonaValidator : AbstractValidator<Persona>
    {
        public PersonaValidator()
        {
            RuleFor(p => p.Nombre)
                .NotEmpty().WithMessage("El nombre es obligatorio")
                .MaximumLength(50).WithMessage("El nombre no puede tener más de 50 caracteres");

            RuleFor(p => p.Apellido)
                .NotEmpty().WithMessage("El apellido es obligatorio")
                .MaximumLength(50).WithMessage("El apellido no puede tener más de 50 caracteres");

            RuleFor(p => p.Correo)
                .NotEmpty().WithMessage("El correo es obligatorio")
                .EmailAddress().WithMessage("Debe ser un correo válido");

            RuleFor(p => p.Documento)
                .NotEmpty().WithMessage("El documento es obligatorio")
                .MaximumLength(20).WithMessage("El documento no puede tener más de 20 caracteres");

            RuleFor(p => p.Telefono)
                .MaximumLength(15).WithMessage("El teléfono no puede tener más de 15 caracteres")
                .When(p => !string.IsNullOrEmpty(p.Telefono));

            RuleFor(p => p.Direccion)
                .MaximumLength(100).WithMessage("La dirección no puede tener más de 100 caracteres")
                .When(p => !string.IsNullOrEmpty(p.Direccion));
        }
    }
}