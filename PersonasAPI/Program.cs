using FluentValidation;
using PersonasAPI.Models;
using PersonasAPI.Repositories;
using PersonasAPI.Validators;

var builder = WebApplication.CreateBuilder(args);

// Agregar servicios
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Registrar repositorio y validador
builder.Services.AddSingleton<IPersonaRepository, PersonaRepository>();
builder.Services.AddScoped<IValidator<Persona>, PersonaValidator>();

// Configurar CORS para React
builder.Services.AddCors(options =>
{
    options.AddPolicy("PermitirReact", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configurar middleware
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("PermitirReact");
app.UseAuthorization();
app.MapControllers();

app.Run();