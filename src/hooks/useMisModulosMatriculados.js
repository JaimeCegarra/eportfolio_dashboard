import { useState, useEffect } from 'react';

export function useMisModulosMatriculados() {
  const [buscando, setBuscando] = useState(true);
  const [lista, setLista] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/modulos-matriculados')
      .then(res => res.json())
      .then(data => {
        setLista(data);
        setBuscando(false);
      })
      .catch(() => setBuscando(false));
  }, []);

  return { buscando, lista };
}