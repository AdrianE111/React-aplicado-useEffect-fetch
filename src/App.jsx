import { useState } from 'react';
import Galeria from './components/Galeria.jsx'
import Categorias from './components/Categorias.jsx'

export default function App() {
  // Creamos el estado para saber qué categoría eligió el usuario (por defecto: 'todas')
  const [categoriaActiva, setCategoriaActiva] = useState('todas');

  return (
    <main className="app">
      <header className="app__header">
        <h1>La Placita · catálogo</h1>
        <p className="app__sub">Productos traídos de una API real con <code>fetch</code>.</p>
      </header>

      {/* Le pasamos la categoría activa y la función para cambiarla */}
      <Categorias 
        categoriaActiva={categoriaActiva} 
        setCategoriaActiva={setCategoriaActiva} 
      />

      {/* Le pasamos la categoría elegida a la galería para que filtre la ropa */}
      <Galeria categoriaActiva={categoriaActiva} />

    </main>
  )
}