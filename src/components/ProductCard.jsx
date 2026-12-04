import './ProductCard.css'
import './FavoriteButton.css'

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

function ProductCard({
  producto,
  esFavorito,
  isCompared,
  onAddToCart,
  onSelectProduct,
  onToggleFavorite,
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
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = '/product-placeholder.svg'
          }}
        />
        <span className="product-category">{producto.categoria}</span>
        <button
          className={`favorite-button product-card-favorite ${esFavorito ? 'is-active' : ''}`}
          type="button"
          aria-label={`${esFavorito ? 'Quitar' : 'Añadir'} ${producto.nombre} ${esFavorito ? 'de' : 'a'} favoritos`}
          aria-pressed={esFavorito}
          onClick={(event) => {
            event.stopPropagation()
            onToggleFavorite(producto.id)
          }}
        >
          {esFavorito ? '♥' : '♡'}
        </button>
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
