import { useForm } from 'react-hook-form';
import { TextField, Button } from '@mui/material';
import { useContext } from 'react';
import { UserContext } from '../../context/UserContext';

function NuevaEvidenciaForm({ tarea, onGuardar }) {
  const usuario = useContext(UserContext);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      url: "",
      descripcion: ""
    }
  });

  const onSubmit = (data) => {
    const evidencia = {
      tarea_id: tarea ? tarea.id : null,
      estudiante_id: usuario,
      url: data.url,
      descripcion: data.descripcion,
      estado_validacion: "pendiente"
    };
    onGuardar(evidencia);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <TextField 
        label="URL" 
        {...register("url", { required: true, pattern: /^https?:\/\/.+/ })} 
        error={!!errors.url}
        fullWidth 
        margin="normal" 
      />
      <TextField 
        label="Descripción" 
        {...register("descripcion", { required: true })} 
        error={!!errors.descripcion}
        fullWidth 
        margin="normal" 
      />
      <Button type="submit" variant="contained" sx={{ mt: 2 }}>AÑADIR EVIDENCIA</Button>
    </form>
  );
}

export default NuevaEvidenciaForm;