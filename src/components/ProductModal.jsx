import { useEffect } from 'react'
import './ProductModal.css'

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

function ProductModal({ producto, onClose, onAddToCart }) {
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
        <img className="product-modal-image" src={producto.imagen} alt={producto.nombre} />
        <div className="product-modal-content">
          <span className="product-modal-category">{producto.categoria}</span>
          <h2 id="product-modal-title">{producto.nombre}</h2>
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
