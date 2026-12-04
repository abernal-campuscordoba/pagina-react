import './ProductCard.css'

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

function ProductCard({
  producto,
  onAddToCart,
  onSelectProduct,
  isCompared,
  onToggleCompare,
  compareLimitReached,
}) {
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
        <button
          className={`compare-toggle ${isCompared ? 'is-selected' : ''}`}
          type="button"
          onClick={() => onToggleCompare(producto.id)}
          disabled={!isCompared && compareLimitReached}
          aria-pressed={isCompared}
        >
          {isCompared ? '✓ Comparando' : 'Comparar'}
        </button>
        <div className="product-actions">
          <button
            className="details-button"
            type="button"
            onClick={() => onSelectProduct(producto)}
          >
            Ver detalles
          </button>
          <button
            className="add-button"
            type="button"
            onClick={() => onAddToCart(producto)}
            disabled={agotado}
          >
            Añadir al carrito
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
