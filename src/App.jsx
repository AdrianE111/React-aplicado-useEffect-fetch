import Galeria from './components/Galeria.jsx'
import Categorias from './components/Categorias.jsx' // 👈 Import descomentado

// App NO trae datos: COMPONE la pagina montando componentes.
export default function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1>La Placita · catálogo</h1>
        <p className="app__sub">Productos traídos de una API real con <code>fetch</code>.</p>
      </header>

      {/* Aquí montamos tu nuevo componente */}
      <Categorias />

      {/* La galeria ya trae sus datos sola (mirá components/Galeria.jsx) */}
      <Galeria />

    </main>
  )
}