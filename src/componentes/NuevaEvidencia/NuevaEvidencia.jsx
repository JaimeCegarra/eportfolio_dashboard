import { useState } from 'react';
import SelectorTareaRA from '../SelectorTareaRA/SelectorTareaRA.jsx';
import NuevaEvidenciaForm from '../NuevaEvidenciaForm/NuevaEvidenciaForm.jsx';
import { useEvidencias } from '../../hooks/useEvidencias';

function NuevaEvidencia() {
  const [tareaSeleccionada, setTareaSeleccionada] = useState(null);
  const { insertarEvidencia } = useEvidencias();

  const handleSeleccionar = (tarea) => {
    setTareaSeleccionada(tarea);
  };

  const handleGuardar = async (evidencia) => {
    const resultado = await insertarEvidencia(evidencia);
    console.log("Evidencia insertada:", resultado || evidencia);
  };

  return (
    <div>
      <SelectorTareaRA onSeleccionar={handleSeleccionar} />
      <NuevaEvidenciaForm tarea={tareaSeleccionada} onGuardar={handleGuardar} />
    </div>
  );
}

export default NuevaEvidencia;