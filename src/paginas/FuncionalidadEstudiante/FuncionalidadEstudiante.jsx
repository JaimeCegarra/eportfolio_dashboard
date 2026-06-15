import { useState } from 'react';
import { Tabs, Tab, Box } from '@mui/material';
import { useParams } from 'react-router-dom';
import ProgresoCompletoAlumno from '../../componentes/ProgresoCompletoAlumno/ProgresoCompletoAlumno';
import NuevaEvidencia from '../../componentes/NuevaEvidencia/NuevaEvidencia';
import RevisionesPendientes from '../../componentes/RevisionesPendientes/RevisionesPendientes';

function FuncionalidadEstudiante() {
  const { modulo } = useParams();
  const [tabIndex, setTabIndex] = useState(0);

  const handleChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <h3>Módulo ID: {modulo}</h3>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tabIndex} onChange={handleChange}>
          <Tab label="Mi progreso completo" />
          <Tab label="Subir nueva evidencia" />
          <Tab label="Mis revisiones pendientes" />
        </Tabs>
      </Box>
      
      <Box sx={{ p: 3 }}>
        {tabIndex === 0 && <ProgresoCompletoAlumno />}
        {tabIndex === 1 && <NuevaEvidencia />}
        {tabIndex === 2 && <RevisionesPendientes />}
      </Box>
    </Box>
  );
}

export default FuncionalidadEstudiante;