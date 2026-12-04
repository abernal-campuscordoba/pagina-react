import { useEffect } from 'react'
import './ProductModal.css'
import './FavoriteButton.css'

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

function ProductModal({
  producto,
  onClose,
  onAddToCart,
  favoritos,
  onToggleFavorite,
}) {
  useEffect(() => {
    if (!producto) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [producto, onClose])

  if (!producto) return null

  const agotado = producto.stock === 0
  const esFavorito = favoritos.includes(producto.id)

  return (
    <div
      className="product-modal-layer"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <button
          className="product-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalles del producto"
        >
          ✕
        </button>
        <img
          className="product-modal-image"
          src={producto.imagen}
          alt={producto.nombre}
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = '/product-placeholder.svg'
          }}
        />
        <div className="product-modal-content">
          <span className="product-modal-category">{producto.categoria}</span>
          <div className="product-modal-title-row">
            <h2 id="product-modal-title">{producto.nombre}</h2>
            <button
              className={`favorite-button product-modal-favorite ${esFavorito ? 'is-active' : ''}`}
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
          <p className="product-modal-price">{currencyFormatter.format(producto.precio)}</p>
          <p className="product-modal-description">{producto.descripcion}</p>
          <p className={`product-modal-stock ${agotado ? 'is-out-of-stock' : ''}`}>
            {agotado ? 'Agotado' : `Stock disponible: ${producto.stock} unidades`}
          </p>
          <button
            className={`product-modal-add ${agotado ? 'is-out-of-stock' : ''}`}
            type="button"
            onClick={() => onAddToCart(producto)}
          >
            {agotado ? 'Agotado' : 'Añadir al carrito'}
          </button>
        </div>
      </section>
    </div>
  )
}

export default ProductModal
