import { useState, useEffect } from 'react';

export default function Categorias() {
  // Zona 1: Estado (Las 3 caras)
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Zona 2: useEffect
  useEffect(() => {
    fetch('https://fakestoreapi.com/products/categories')
      .then((res) => {
        if (!res.ok) throw new Error('Error al obtener las categorías');
        return res.json();
      })
      .then((data) => {
        // Simulamos un retraso de 1 segundo para ver el "cargando"
        setTimeout(() => {
          setCategorias(data);
          setCargando(false);
        }, 1000);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, []); // 👈 Arreglo vacío: el fetch solo ocurre una vez al montar

  // Zona 3: Las 3 caras (Renderizado)
  
  // Cara 1: Cargando
  if (cargando) return <p style={{ color: 'white' }}>Cargando categorías...</p>;
  
  // Cara 2: Error
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  // Cara 3: Éxito (Mapeo de los textos a "chips")
  return (
    <section className="categorias-section">
      <h2 style={{ color: 'white', marginBottom: '15px' }}>Categorías</h2>
      
      {/* Contenedor flex para alinear los chips */}
      <div style={{ 
          display: 'flex', 
          gap: '10px', 
          flexWrap: 'wrap', 
          marginBottom: '30px' 
      }}>
        {categorias.map((categoria, index) => (
          <span 
            key={index} 
            style={{ 
              padding: '8px 20px', 
              backgroundColor: '#1a2233', // Fondo azul muy oscuro para combinar
              color: 'white', // Texto claro
              borderRadius: '25px', // Bordes redondeados
              textTransform: 'capitalize', // Primera letra en mayúscula
              fontSize: '1rem',
              fontWeight: '500',
              border: '1px solid #2d3e5a', // Borde sutil para definirlo mejor
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)' // Sombra suave
            }}
          >
            {categoria}
          </span>
        ))}
      </div>
    </section>
  );
}