import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { Link } from 'react-router-dom';
import { useRolesMock } from '../../hooks/useRolesMock.js';
import { useMisModulosImpartidosMock } from '../../hooks/useMisModulosImpartidosMock.js';
import { useMisModulosMatriculadosMock } from '../../hooks/useMisModulosMatriculadosMock.js';

function MenuRoles() {
  const { lista: rolesUsuario } = useRolesMock();
  const { lista: impartidos } = useMisModulosImpartidosMock();
  const { lista: matriculados } = useMisModulosMatriculadosMock();

  const menuAdministrador = [
    { nombre: "Familias profesionales", ruta: "/familiasprofesionales" },
    { nombre: "Ciclos formativos", ruta: "/" },
    { nombre: "Módulos formativos", ruta: "/" },
    { nombre: "Resultados de aprendizaje", ruta: "/" },
    { nombre: "Criterios de evaluación", ruta: "/" },
    { nombre: "Crear usuarios", ruta: "/" },
    { nombre: "Asignar roles", ruta: "/" },
    { nombre: "Gestionar matrículas", ruta: "/" },
    { nombre: "Asignar docentes", ruta: "/" }
  ];

  return (
    <div>
      {rolesUsuario.includes("administrador") && (
        <Accordion>
          <AccordionSummary expandIcon={<span style={{fontSize: '12px'}}>v</span>}>
            <span style={{ fontSize: '0.9rem' }}>administrador</span>
          </AccordionSummary>
          <AccordionDetails>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, textAlign: 'center' }}>
              {menuAdministrador.map((op, index) => (
                <li key={index} style={{ marginBottom: '12px' }}>
                  <Link to={op.ruta} style={{ textDecoration: 'none', color: '#1976d2', fontSize: '0.8rem' }}>
                    {op.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </AccordionDetails>
        </Accordion>
      )}

      {rolesUsuario.includes("docente") && (
        <Accordion>
          <AccordionSummary expandIcon={<span style={{fontSize: '12px'}}>v</span>}>
            <span style={{ fontSize: '0.9rem' }}>docente</span>
          </AccordionSummary>
          <AccordionDetails>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, textAlign: 'center' }}>
              {impartidos.map((mod) => (
                <li key={mod.id} style={{ marginBottom: '12px' }}>
                  <Link to={`/funcionalidaddocente/${mod.id}`} style={{ textDecoration: 'none', color: '#1976d2', fontSize: '0.8rem' }}>
                    {mod.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </AccordionDetails>
        </Accordion>
      )}

      {rolesUsuario.includes("estudiante") && (
        <Accordion>
          <AccordionSummary expandIcon={<span style={{fontSize: '12px'}}>v</span>}>
            <span style={{ fontSize: '0.9rem' }}>estudiante</span>
          </AccordionSummary>
          <AccordionDetails>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, textAlign: 'center' }}>
              {matriculados.map((mod) => (
                <li key={mod.id} style={{ marginBottom: '12px' }}>
                  <Link to={`/funcionalidadestudiante/${mod.id}`} style={{ textDecoration: 'none', color: '#1976d2', fontSize: '0.8rem' }}>
                    {mod.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </AccordionDetails>
        </Accordion>
      )}
    </div>
  );
}

export default MenuRoles;