import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { TokenContext } from './context/TokenContext';
import { UserContext } from './context/UserContext';

import Cabecera from './componentes/Cabecera/Cabecera';
import Roles from './componentes/Roles/Roles';
import MenuRoles from './componentes/MenuRoles/MenuRoles';
import Dashboard from './componentes/Dashboarrd/Dashboard';

import PaginaFamiliasProfesionales from './paginas/PaginaFamiliasProfesionales/PaginaFamiliasProfesionales';
import FuncionalidadDocente from './paginas/FuncionalidadDocente/FuncionalidadDocente';
import FuncionalidadEstudiante from './paginas/FuncionalidadEstudiante/FuncionalidadEstudiante';

import './App.css';

function App() {
  const [token] = useState("token_12345");
  const [user] = useState("Jaime");

  return (
    <TokenContext.Provider value={token}>
      <Cabecera usuario={user} />
      <UserContext.Provider value={user}>
        <div style={{ display: 'flex' }}>
          <aside style={{ width: '250px', backgroundColor: '#e0e0e0', minHeight: '100vh' }}>
            <Roles menu={<MenuRoles />} />
          </aside>
          <main style={{ flex: 1, backgroundColor: '#adff2f', minHeight: '100vh', padding: '20px' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/familiasprofesionales" element={<PaginaFamiliasProfesionales />} />
              <Route path="/funcionalidaddocente/:modulo" element={<FuncionalidadDocente />} />
              <Route path="/funcionalidadestudiante/:modulo" element={<FuncionalidadEstudiante />} />
            </Routes>
          </main>
        </div>
      </UserContext.Provider>
    </TokenContext.Provider>
  );
}

export default App;
