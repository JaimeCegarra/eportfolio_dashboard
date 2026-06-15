import BasicTable from '../BasicTable/BasicTable.jsx';

function FamiliasProfesionales() {
  const columnas = ["ID", "Familia Profesional"];
  
  const datos = [
    { id: 1, nombre: "Informática y Comunicaciones" },
    { id: 2, nombre: "Administración y Gestión" },
    { id: 3, nombre: "Comercio y Marketing" },
    { id: 4, nombre: "Hostelería y Turismo" },
    { id: 5, nombre: "Sanidad" }
  ];

  return (
    <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px' }}>
      <h2 style={{ marginTop: 0 }}>Familias Profesionales</h2>
      <BasicTable columnas={columnas} datos={datos} />
    </div>
  );
}

export default FamiliasProfesionales;