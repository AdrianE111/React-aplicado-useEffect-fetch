import Galeria from './components/Galeria.jsx'
// import Categorias from './components/Categorias.jsx'   // 👈 EJERCICIO: descomentá cuando lo crees

// App NO trae datos: COMPONE la pagina montando componentes.
export default function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1>La Placita · catálogo</h1>
        <p className="app__sub">Productos traídos de una API real con <code>fetch</code>.</p>
      </header>

      {/* La galeria ya trae sus datos sola (mirá components/Galeria.jsx) */}
      <Galeria />

      {/* ============================================================
          👇 TU EJERCICIO (Clase 11) — un segundo componente con fetch
          ------------------------------------------------------------
          1. Creá  src/components/Categorias.jsx  copiando el molde de
             Galeria.jsx (sus 3 zonas: estado · useEffect · 3 caras).
          2. Cambiá el endpoint a:
             https://fakestoreapi.com/products/categories
             (devuelve una lista de TEXTOS → pintalos como chips)
          3. Descomentá el import de arriba y montá <Categorias /> acá:

             <Categorias />

          Regla del curso: la IA puede escribirlo, pero vos lo leés y
          respondés por él. ¿Maneja las 3 caras? ¿el useEffect tiene []?
          ============================================================ */}

    </main>
  )
}
