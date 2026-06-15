import { Box, Divider } from '@mui/material';

function Roles({ menu }) {
  return (
    <Box sx={{ p: 2 }}>
      <h3 style={{ margin: '0 0 10px 0', textAlign: 'center', color: '#333' }}>
        Menú Principal
      </h3>
      <Divider sx={{ mb: 2 }} />
      {menu}
    </Box>
  );
}

export default Roles;