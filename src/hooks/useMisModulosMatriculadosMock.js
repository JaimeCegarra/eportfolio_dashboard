import { useState } from 'react';
import modulosMatriculados from '../mocks/mock-matriculados';

export function useMisModulosMatriculadosMock() {
  const [buscando] = useState(false);
  const [lista] = useState(modulosMatriculados.Victor.lista);

  return { buscando, lista };
}