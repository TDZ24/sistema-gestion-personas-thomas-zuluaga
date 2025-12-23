import FormularioBase from '../components/FormularioBase';
import { personaService } from '../services/personaService';

const FormularioB = () => {
  const camposExtendidos = [
    { name: 'nombre', label: 'Nombre', type: 'text', required: true },
    { name: 'apellido', label: 'Apellido', type: 'text', required: true },
    { name: 'correo', label: 'Correo Electrónico', type: 'email', required: true },
    { name: 'documento', label: 'Documento de Identidad', type: 'text', required: true },
    { name: 'telefono', label: 'Teléfono (Opcional)', type: 'tel', required: false },
    { name: 'direccion', label: 'Dirección (Opcional)', type: 'text', required: false }
  ];

  const handleSubmit = async (formData) => {
    await personaService.crear(formData);
  };

  return (
    <div>
      <FormularioBase
        campos={camposExtendidos}
        onSubmit={handleSubmit}
        titulo="📝 Agregar Persona - Datos Completos"
      />
    </div>
  );
};

export default FormularioB;