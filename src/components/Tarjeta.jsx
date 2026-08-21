// Recibe un producto por props (como en la Clase 9) y lo muestra.
// Campos de Fake Store API: title · price · category · image
export default function Tarjeta({ title, price, category, image }) {
  return (
    <article className="tarjeta">
      <div className="tarjeta__img">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <span className="tarjeta__cat">{category}</span>
      <h3 className="tarjeta__titulo">{title}</h3>
      <p className="tarjeta__precio">$ {price}</p>
    </article>
  )
}
