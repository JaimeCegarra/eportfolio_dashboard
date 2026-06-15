import { useState } from 'react';
import roles from '../mocks/mock-roles';

export function useRolesMock() {
  const [buscando] = useState(false);
  const [lista] = useState(roles.Victor.roles);

  return { buscando, lista };
}