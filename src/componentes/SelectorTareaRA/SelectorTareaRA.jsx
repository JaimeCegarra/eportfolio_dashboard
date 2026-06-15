import { MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { useState, useEffect } from 'react';

function SelectorTareaRA({ onSeleccionar }) {
  const [tareas, setTareas] = useState([]);
  const [seleccion, setSeleccion] = useState("");

  useEffect(() => {
    fetch('http://localhost:3000/tareas?ra=RA1')
      .then(res => res.json())
      .then(data => setTareas(data))
      .catch(() => setTareas([]));
  }, []);

  const handleChange = (e) => {
    setSeleccion(e.target.value);
    const tareaObj = tareas.find(t => t.id === e.target.value);
    onSeleccionar(tareaObj);
  };

  return (
    <FormControl fullWidth margin="normal">
      <InputLabel id="select-tarea-label">Selecciona Tarea</InputLabel>
      <Select 
        labelId="select-tarea-label"
        value={seleccion} 
        onChange={handleChange} 
        label="Selecciona Tarea"
      >
        <MenuItem value=""><em>Sin seleccionar</em></MenuItem>
        {tareas.map((tarea) => (
          <MenuItem key={tarea.id} value={tarea.id}>
            {tarea.observaciones}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default SelectorTareaRA;