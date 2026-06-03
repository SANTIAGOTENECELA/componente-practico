export default function Card(props) {
  return (
    <div style={{ border: '1px solid #e0e0e0', padding: '20px', margin: '15px', borderRadius: '6px', width: '260px', backgroundColor: '#fff' }}>
      <h3 style={{ color: '#222', marginTop: 0, marginBottom: '10px' }}>{props.titulo}</h3>
      <p style={{ color: '#555', fontSize: '14px', lineHeight: '1.5', margin: 0 }}>{props.descripcion}</p>
    </div>
  );
}