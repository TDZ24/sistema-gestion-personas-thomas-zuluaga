import FormularioBase from '../components/FormularioBase';
import { personaService } from '../services/personaService';

const FormularioA = () => {
  const camposBasicos = [
    { name: 'nombre', label: 'Nombre', type: 'text', required: true },
    { name: 'apellido', label: 'Apellido', type: 'text', required: true },
    { name: 'correo', label: 'Correo Electrónico', type: 'email', required: true },
    { name: 'documento', label: 'Documento de Identidad', type: 'text', required: true }
  ];

  const handleSubmit = async (formData) => {
    await personaService.crear(formData);
  };

  return (
    <div>
      <FormularioBase
        campos={camposBasicos}
        onSubmit={handleSubmit}
        titulo="➕ Agregar Persona - Datos Básicos"
      />
    </div>
  );
};

export default FormularioA;