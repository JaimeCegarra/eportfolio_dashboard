function Cabecera({ usuario }) {
  return (
    <header style={{ backgroundColor: '#2e7d32', color: 'white', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ margin: 0, fontSize: '1.2rem' }}>
        Gestión de ePortfolio
      </h2>
      <span style={{ fontWeight: 'bold' }}>
        Usuario: {usuario}
      </span>
    </header>
  );
}

export default Cabecera;