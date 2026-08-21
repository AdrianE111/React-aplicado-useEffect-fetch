import { useState, useEffect } from 'react';

// Recibimos las propiedades (props) que nos mandó el padre (App.jsx)
export default function Categorias({ categoriaActiva, setCategoriaActiva }) {
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/categories')
      .then((res) => {
        if (!res.ok) throw new Error('Error al obtener las categorías');
        return res.json();
      })
      .then((data) => {
        // Le agregamos la opción "todas" al inicio de la lista que nos dio la API
        setCategorias(['todas', ...data]);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, []);

  if (cargando) return <p style={{ color: 'white' }}>Cargando categorías...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <section className="categorias-section">
      <h2 style={{ color: 'white', marginBottom: '15px' }}>Categorías</h2>
      
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }}>
        {categorias.map((categoria, index) => {
          // Verificamos si este botón es el que el usuario clickeó
          const esActiva = categoria === categoriaActiva;

          return (
            <button 
              key={index} 
              onClick={() => setCategoriaActiva(categoria)} // 👈 EL EVENTO QUE CAMBIA EL ESTADO
              style={{ 
                padding: '8px 20px', 
                backgroundColor: esActiva ? '#ffffff' : '#1a2233', // Blanco si está activo, azul oscuro si no
                color: esActiva ? '#000000' : 'white', // Texto negro si está activo
                borderRadius: '25px', 
                textTransform: 'capitalize',
                fontSize: '1rem',
                fontWeight: '500',
                border: '1px solid #2d3e5a',
                cursor: 'pointer', // Pone la manita al pasar el mouse
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                transition: 'all 0.2s ease-in-out' // Animación suave al cambiar de color
              }}
            >
              {categoria}
            </button>
          );
        })}
      </div>
    </section>
  );
}