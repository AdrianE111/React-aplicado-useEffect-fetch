import { useState, useEffect } from 'react'
import Tarjeta from './Tarjeta.jsx'

// La API de la Clase 6, ahora dentro de React. Trae productos reales.
const API = 'https://fakestoreapi.com/products'

export default function Galeria({ categoriaActiva }) { // 👈 1. Recibimos la prop
  // ── ZONA A · estado ── una cara, un estado
  const [productos, setProductos] = useState([])   // los datos (arrancan vacíos)
  const [cargando, setCargando]   = useState(true) // ¿todavía esperando?
  const [error, setError]         = useState(false) // ¿algo falló?

  // ── ZONA B · efecto ── pedir los datos UNA sola vez, al montar
  useEffect(() => {
    fetch(API)
      .then((r) => {
        if (!r.ok) throw new Error('El servidor respondió mal')
        return r.json()                 // el texto JSON → datos de JS
      })
      .then((data) => setProductos(data))   // llegaron → al estado
      .catch(() => setError(true))          // falló → cara de error
      .finally(() => setCargando(false))    // pase lo que pase → dejá de cargar
  }, []) // [] = una sola vez

  // ── ZONA C · las 3 caras ── una guarda por cara
  if (cargando) return <p className="estado">Cargando productos…</p>
  if (error) return <p className="estado estado--error">No se pudo cargar 😕</p>

  // 👇 2. Filtramos la lista dependiendo del botón seleccionado
  const productosFiltrados = categoriaActiva === 'todas' 
    ? productos 
    : productos.filter((p) => p.category === categoriaActiva)

  return (
    <section className="galeria">
      {/* 👇 3. Usamos la lista ya filtrada para dibujar las tarjetas */}
      {productosFiltrados.map((p) => (
        <Tarjeta key={p.id} {...p} />
      ))}
    </section>
  )
}