export function useEvidencias() {
  const insertarEvidencia = async (evidencia) => {
    try {
      const res = await fetch('http://localhost:3000/evidencias', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(evidencia)
      });
      return await res.json();
    } catch (error) {
      return null;
    }
  };

  return { insertarEvidencia };
}