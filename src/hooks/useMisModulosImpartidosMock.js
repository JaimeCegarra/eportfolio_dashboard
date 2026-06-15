import { useState } from 'react';
import impartidos from '../mocks/mock-impartidos';

export function useMisModulosImpartidosMock() {
  const [buscando] = useState(false);
  const [lista] = useState(impartidos.Victor.lista);

  return { buscando, lista };
}