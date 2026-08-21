# Galería React + fetch · Clase 11

Base de la **Clase 11 (React aplicado)** del curso Programación Web (URL).

La galería **ya trae sus productos de una API real** (`fakestoreapi.com`) usando `useEffect` + `fetch`, y maneja las **3 caras**: cargando, error y datos. Es la misma API de la Clase 6, ahora dentro de React.

## Cómo correrlo

Necesitás **Node 18 o más nuevo**. Poné la carpeta **fuera de OneDrive** para evitar problemas.

```bash
git clone <el-link-que-te-pasó-el-profe>
cd galeria-react-fetch
npm install     # baja React y Vite (tarda la primera vez)
npm run dev     # levanta el servidor local
```

Abrí **http://localhost:5173**. Deberías ver la galería trayendo productos reales.

## Cómo está armado

```
src/
  main.jsx              arranca React (no lo tocás)
  App.jsx               COMPONE la página · acá montás tus componentes
  components/
    Galeria.jsx         ← TRAE DATOS con fetch (3 zonas: A estado · B efecto · C 3 caras)
    Tarjeta.jsx         muestra un producto (props, de la Clase 9)
  index.css             estilos
```

El fetch **no** vive en `App.jsx`; vive **dentro** del componente que trae datos (`Galeria.jsx`), en las mismas 3 zonas de la Clase 10:

- **Zona A · estado** — `productos`, `cargando`, `error` (una cara, un estado).
- **Zona B · efecto** — `useEffect(() => { fetch(...) }, [])` (una sola vez, al montar).
- **Zona C · las 3 caras** — una guarda por cara: `if (cargando)…`, `if (error)…`, y la galería.

## 🛠 Tu ejercicio

Agregá una **segunda sección que traiga datos**, en un componente nuevo con su **propio** fetch.

1. Creá `src/components/Categorias.jsx` copiando el **molde** de `Galeria.jsx` (sus 3 zonas).
2. Cambiá el endpoint a `https://fakestoreapi.com/products/categories`
   (devuelve una **lista de textos** → mostralos como chips con la clase `.chips` / `.chip`).
3. En `App.jsx`: descomentá el `import` y montá `<Categorias />` debajo de la galería
   (está marcado con `👇 TU EJERCICIO`).

**Meta:** dos secciones en la página, las dos traen datos, las dos con sus **3 caras**.
Probá cortar el internet un segundo y recargá: ¿aparece la cara de **error**, o la pantalla queda en blanco?

## La regla del curso

La IA puede escribirte el componente en segundos. Pero **vos respondés por ese código, no la IA.**
Antes de darlo por bueno, leelo y preguntá(te): ¿maneja las **3 caras**? ¿el `useEffect` tiene `[]`?
¿usa su **propio** estado (no el de la galería)? Preguntale a la IA sus 3: ¿la decisión más difícil?
¿qué descartó? ¿de qué está menos segura?
