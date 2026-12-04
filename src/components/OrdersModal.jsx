import { useEffect } from 'react'
import './OrdersModal.css'

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

function OrdersModal({ isOpen, pedidos, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="orders-modal-layer"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="orders-modal" role="dialog" aria-modal="true" aria-labelledby="orders-modal-title">
        <header className="orders-modal-header">
          <div>
            <p className="eyebrow">Tu historial</p>
            <h2 id="orders-modal-title">Mis pedidos</h2>
          </div>
          <button type="button" className="orders-modal-close" onClick={onClose} aria-label="Cerrar pedidos">✕</button>
        </header>
        <div className="orders-list">
          {pedidos.length === 0 ? (
            <p className="orders-empty">Todavía no has realizado ningún pedido.</p>
          ) : [...pedidos].map((pedido) => (
            <article className="order-card" key={pedido.id}>
              <div className="order-card-heading">
                <div>
                  <h3>{pedido.id}</h3>
                  <time>{pedido.fecha}</time>
                </div>
                <strong>{currencyFormatter.format(pedido.total)}</strong>
              </div>
              <p className="order-customer">{pedido.cliente.nombre} · {pedido.cliente.direccion}</p>
              <ul>
                {pedido.articulos.map((articulo) => (
                  <li key={articulo.id}>{articulo.nombre} × {articulo.cantidad}</li>
                ))}
              </ul>
              {pedido.descuento > 0 && (
                <p className="order-discount">Descuento aplicado: −{currencyFormatter.format(pedido.descuento)}</p>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default OrdersModal
