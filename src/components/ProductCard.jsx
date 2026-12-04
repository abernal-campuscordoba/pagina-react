import './ProductCard.css'

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

function ProductCard({ producto, onAddToCart, onSelectProduct }) {
  const agotado = producto.stock === 0

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img
          className="product-image"
          src={producto.imagen}
          alt={producto.nombre}
          loading="lazy"
        />
        <span className="product-category">{producto.categoria}</span>
      </div>
      <div className="product-info">
        <div className="product-title-row">
          <h3>{producto.nombre}</h3>
          <span className="product-price">{currencyFormatter.format(producto.precio)}</span>
        </div>
        <p className={`product-stock ${agotado ? 'is-out-of-stock' : ''}`}>
          {agotado ? 'Agotado' : `Quedan ${producto.stock} unidades`}
        </p>
        <div className="product-actions">
          <button
            className="details-button"
            type="button"
            onClick={() => onSelectProduct(producto)}
          >
            Ver detalles
          </button>
          <button
            className={`add-button ${agotado ? 'is-out-of-stock' : ''}`}
            type="button"
            onClick={() => onAddToCart(producto)}
          >
            {agotado ? 'Agotado' : 'Añadir al carrito'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
