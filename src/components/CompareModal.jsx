import { useEffect } from 'react'
import './CompareModal.css'

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

function CompareModal({ isOpen, productos, onClose, onRemoveProduct, onAddToCart }) {
  useEffect(() => {
    if (!isOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const precioMinimo = Math.min(...productos.map((producto) => producto.precio))

  return (
    <div
      className="compare-modal-layer"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="compare-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-modal-title"
      >
        <header className="compare-modal-header">
          <div>
            <p className="eyebrow">Cara a cara</p>
            <h2 id="compare-modal-title">Comparar productos</h2>
          </div>
          <button type="button" className="compare-modal-close" onClick={onClose} aria-label="Cerrar comparador">✕</button>
        </header>
        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Característica</th>
                {productos.map((producto) => (
                  <th scope="col" key={producto.id}>
                    <div className="compare-product-heading">
                      <span>{producto.nombre}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveProduct(producto.id)}
                        aria-label={`Quitar ${producto.nombre}`}
                      >
                        Quitar
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Imagen</th>
                {productos.map((producto) => (
                  <td key={producto.id}><img className="compare-product-image" src={producto.imagen} alt={producto.nombre} /></td>
                ))}
              </tr>
              <tr>
                <th scope="row">Categoría</th>
                {productos.map((producto) => <td key={producto.id}>{producto.categoria}</td>)}
              </tr>
              <tr>
                <th scope="row">Precio</th>
                {productos.map((producto) => (
                  <td className={producto.precio === precioMinimo ? 'compare-best-price' : ''} key={producto.id}>
                    {currencyFormatter.format(producto.precio)}
                    {producto.precio === precioMinimo && <span className="compare-cheapest">Más económico</span>}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Stock disponible</th>
                {productos.map((producto) => <td key={producto.id}>{producto.stock} unidades</td>)}
              </tr>
              <tr>
                <th scope="row">Descripción</th>
                {productos.map((producto) => <td className="compare-description" key={producto.id}>{producto.descripcion}</td>)}
              </tr>
              <tr>
                <th scope="row">Compra</th>
                {productos.map((producto) => (
                  <td key={producto.id}>
                    <button
                      className="compare-add-button"
                      type="button"
                      onClick={() => onAddToCart(producto)}
                      disabled={producto.stock <= 0}
                    >
                      Añadir al carrito
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default CompareModal
