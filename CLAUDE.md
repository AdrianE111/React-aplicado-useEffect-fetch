# Contexto del proyecto · galería React + fetch

Proyecto de la **Clase 11** del curso Programación Web (URL). React + Vite (JSX, sin TypeScript).

## Qué es

Una galería que trae productos de una API real (`fakestoreapi.com`) con `useEffect` + `fetch`, manejando las **3 caras**: cargando, error y datos.

## Convenciones

- Componentes en `src/components/`, uno por archivo, en PascalCase (`Galeria.jsx`, `Tarjeta.jsx`).
- `App.jsx` **compone** (monta componentes); **no** trae datos.
- Cada componente que trae datos es dueño de **sus** 3 estados (`datos`, `cargando`, `error`) y su `useEffect(() => {...}, [])`.
- Siempre dibujar las **3 caras**: nunca dejar la pantalla en blanco si el fetch falla.
- Estilos en `src/index.css` con clases descriptivas (BEM suave: `.tarjeta`, `.tarjeta__precio`).

## El molde de un componente que trae datos

```jsx
const [datos, setDatos] = useState([])
const [cargando, setCargando] = useState(true)
const [error, setError] = useState(false)

useEffect(() => {
  fetch(URL)
    .then(r => { if (!r.ok) throw new Error(); return r.json() })
    .then(setDatos)
    .catch(() => setError(true))
    .finally(() => setCargando(false))
}, [])

if (cargando) return <p className="estado">Cargando…</p>
if (error) return <p className="estado estado--error">No se pudo cargar</p>
// ...render de los datos
```

## Norma de responsabilidad (eje del curso)

La IA puede generar código; **el alumno responde por lo que entrega**. Todo lo que venga de un
asistente se **lee y se critica** antes de aceptarlo (loop CE: Plan → Work → **Review** → Compound).
