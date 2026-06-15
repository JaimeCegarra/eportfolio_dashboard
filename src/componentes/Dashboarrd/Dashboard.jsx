import { Box, Paper } from '@mui/material';

function Dashboard() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
      <Paper sx={{ p: 4, textAlign: 'center', maxWidth: 600, boxShadow: 3 }}>
        <h2 style={{ marginTop: 0 }}>Bienvenido a tu panel</h2>
        <p>
          Utiliza el menú de navegación de la izquierda para desplegar tus roles. 
          Desde ahí podrás acceder a las funcionalidades de estudiante y docente, o gestionar los datos como administrador.
        </p>
      </Paper>
    </Box>
  );
}

export default Dashboard;