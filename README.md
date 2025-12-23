# Sistema de Gestión de Personas

Sistema completo de CRUD para gestionar personas con validaciones, búsqueda y diseño responsive.

## Descripción

Aplicación full-stack que permite:
-  Crear personas con datos básicos o completos
-  Listar todas las personas registradas
-  Buscar personas por nombre o apellido
-  Actualizar información de personas
-  Eliminar personas del sistema

## Tecnologías Utilizadas

### Backend
- **ASP.NET Core 8.0** - Framework web
- **C#** - Lenguaje de programación
- **FluentValidation** - Validaciones
- **Swagger** - Documentación de API
- **Almacenamiento en memoria** - Sin base de datos

### Frontend
- **React 18** - Librería de UI
- **Vite** - Build tool
- **React Router** - Navegación
- **Axios** - Cliente HTTP
- **CSS personalizado** - Estilos

## Estructura del Proyecto

```
MiProyectoPersonas/
├── PersonasAPI/          # Backend en ASP.NET Core
│   ├── Controllers/
│   ├── Models/
│   ├── Repositories/
│   ├── Validators/
│   └── Program.cs
├── personas-frontend/    # Frontend en React
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## Instalación y Ejecución

### Requisitos Previos

- [.NET 8.0 SDK (o superior)](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/)
- Git

### Clonar el Repositorio

```bash
git clone https://github.com/TDZ24/sistema-gestion-personas-thomas-zuluaga.git
cd MiProyectoPersonas
```

### Ejecutar el Backend

```bash
cd PersonasAPI
dotnet restore
dotnet run
```

El backend estará disponible en: **http://localhost:5010**

Swagger UI: **http://localhost:5010/swagger**

### Ejecutar el Frontend

Abre **otra terminal** en la carpeta raíz:

```bash
cd personas-frontend
npm install
npm run dev
```

El frontend estará disponible en: **http://localhost:5173**

## Endpoints de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/personas` | Obtener todas las personas |
| GET | `/api/personas/{id}` | Obtener persona por ID |
| GET | `/api/personas/buscar?nombre={nombre}` | Buscar por nombre |
| POST | `/api/personas` | Crear nueva persona |
| PUT | `/api/personas/{id}` | Actualizar persona |
| DELETE | `/api/personas/{id}` | Eliminar persona |

## Modelo de Datos

```json
{
  "id": 1,
  "nombre": "Juan",
  "apellido": "Pérez",
  "correo": "juan@example.com",
  "documento": "12345678",
  "telefono": "555-1234",
  "direccion": "Calle Principal 123"
}
```

## Características Principales

### Backend
-  API REST con ASP.NET Core
-  CRUD completo
-  Validaciones con FluentValidation
-  Datos en memoria (sin DB)
-  CORS configurado
-  Documentación con Swagger

### Frontend
-  Componente reutilizable de formularios
-  Dos formularios diferentes (básico y extendido)
-  Listado consolidado con opciones de eliminar
-  Buscador con resultados en tiempo real
-  Notificaciones inline (sin alerts)
-  Diseño responsive
-  Navegación con React Router

## Capturas de Pantalla

### Página Principal con Buscador
![Inicio](/images/Imagen%201.png)

### Formulario de Agregar Persona
![Formulario](/images/Imagen%202.png)

### Listado de Personas
![Listado](/images/imagen%203.png)

## Autor

**Thomas David Zuluaga Flórez**
- GitHub: [@TDZ24](https://github.com/TDZ24)

## Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.