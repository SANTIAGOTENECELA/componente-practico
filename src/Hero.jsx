export default function Hero(props) {
  return (
    <div style={{ padding: '60px 20px', textAlign: 'center', backgroundColor: '#f9f9f9', borderBottom: '1px solid #e0e0e0' }}>
      <h1 style={{ color: '#111', fontSize: '28px', marginBottom: '10px' }}>Panel de Control Práctico</h1>
      <p style={{ color: '#666', marginBottom: '20px' }}>Demostración de componentes y manejo de estados en React.</p>
      <button 
        onClick={props.alHacerClic} 
        style={{ padding: '10px 20px', backgroundColor: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '15px' }}
      >
        Incrementar Contador
      </button>
    </div>
  );
}