import { useState } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Card from './Card';
import Footer from './Footer';
import './App.css';

function App() {
  const [contador, setContador] = useState(0);

  const aumentarContador = () => {
    setContador(contador + 1);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', color: '#333', backgroundColor: '#fff', minHeight: '100vh' }}>
      <Navbar />
      
      <Hero alHacerClic={aumentarContador} />
      
      <div style={{ padding: '30px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '22px', color: '#222' }}>
          {contador === 0 ? 'Ningún clic registrado' : `Valor actual del estado: ${contador}`}
        </h2>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', maxWidth: '1000px', margin: '0 auto' }}>
        <Card titulo="Módulo Académico" descripcion="Componente encargado de gestionar la lógica de los requerimientos." />
        <Card titulo="Módulo Técnico" descripcion="Componente encargado de la conexión de datos de la interfaz." />
      </div>

      <Footer />
    </div>
  );
}

export default App;