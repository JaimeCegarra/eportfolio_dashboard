import { useState } from 'react';
import { Tabs, Tab, Box } from '@mui/material';
import { useParams } from 'react-router-dom';
import PlanificarCriterios from '../../componentes/PlanificarCriterios/PlanificarCriterios';
import EvaluarEvidencias from '../../componentes/EvaluarEvidencias/EvaluarEvidencias';
import AsignarRevisiones from '../../componentes/AsignarRevisiones/AsignarRevisiones';
function FuncionalidadDocente() {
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
          <Tab label="Planificar criterios" />
          <Tab label="Evaluar evidencias" />
          <Tab label="Asignar revisiones" />
        </Tabs>
      </Box>
      
      <Box sx={{ p: 3 }}>
        {tabIndex === 0 && <PlanificarCriterios />}
        {tabIndex === 1 && <EvaluarEvidencias />}
        {tabIndex === 2 && <AsignarRevisiones />}
      </Box>
    </Box>
  );
}

export default FuncionalidadDocente;