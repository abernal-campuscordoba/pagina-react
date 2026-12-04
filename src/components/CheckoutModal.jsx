import { useEffect, useState } from 'react'
import './CheckoutModal.css'

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

function createOrderNumber() {
  return `#PED-${Math.floor(10000 + Math.random() * 90000)}`
}

function CheckoutModal({
  isOpen,
  onClose,
  carrito,
  cuponAplicado,
  onCompletePurchase,
}) {
  const [confirmacion, setConfirmacion] = useState(null)
  const subtotal = carrito.reduce(
    (total, producto) => total + producto.precio * producto.cantidad,
    0,
  )
  const descuento = cuponAplicado
    ? (subtotal * cuponAplicado.descuento) / 100
    : 0
  const total = subtotal - descuento

  useEffect(() => {
    if (!isOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const nombre = formData.get('nombre').trim()
    const direccion = formData.get('direccion').trim()
    const numeroPedido = createOrderNumber()

    const pedido = onCompletePurchase({
      numeroPedido,
      nombre,
      direccion,
      articulos: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        cantidad: item.cantidad,
        precio: item.precio,
      })),
      subtotal,
      descuento,
      total,
    })
    setConfirmacion({
      numeroPedido: pedido.id,
      nombre,
      articulos: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        cantidad: item.cantidad,
        precio: item.precio,
      })),
      subtotal,
      descuento,
      total,
    })
  }

  if (!isOpen) return null

  return (
    <div
      className="checkout-modal-layer"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="checkout-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
      >
        <button
          className="checkout-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Cerrar checkout"
        >
          ✕
        </button>

        {confirmacion ? (
          <div className="checkout-confirmation">
            <span className="checkout-success-icon" aria-hidden="true">✓</span>
            <p className="eyebrow">Pedido confirmado</p>
            <h2 id="checkout-modal-title">¡Gracias por tu compra, {confirmacion.nombre}!</h2>
            <p className="checkout-order-number">Pedido {confirmacion.numeroPedido}</p>
            <div className="checkout-receipt">
              <h3>Resumen pagado</h3>
              {confirmacion.articulos.map((item) => (
                <div className="checkout-receipt-item" key={item.id}>
                  <span>{item.nombre} × {item.cantidad}</span>
                  <span>{currencyFormatter.format(item.precio * item.cantidad)}</span>
                </div>
              ))}
              <div className="checkout-total-row">
                <span>Subtotal</span>
                <span>{currencyFormatter.format(confirmacion.subtotal)}</span>
              </div>
              {confirmacion.descuento > 0 && (
                <div className="checkout-total-row checkout-discount">
                  <span>Descuento</span>
                  <span>−{currencyFormatter.format(confirmacion.descuento)}</span>
                </div>
              )}
              <div className="checkout-total-row checkout-grand-total">
                <strong>Total pagado</strong>
                <strong>{currencyFormatter.format(confirmacion.total)}</strong>
              </div>
            </div>
            <button className="checkout-submit" type="button" onClick={onClose}>
              Volver a la tienda
            </button>
          </div>
        ) : (
          <>
            <header className="checkout-modal-header">
              <p className="eyebrow">Último paso</p>
              <h2 id="checkout-modal-title">Finalizar compra</h2>
              <p>Revisa tu pedido y completa tus datos de envío.</p>
            </header>

            <div className="checkout-order-summary">
              <h3>Resumen del pedido</h3>
              <div className="checkout-summary-items">
                {carrito.map((item) => (
                  <div className="checkout-summary-item" key={item.id}>
                    <span>{item.nombre} <small>× {item.cantidad}</small></span>
                    <strong>{currencyFormatter.format(item.precio * item.cantidad)}</strong>
                  </div>
                ))}
              </div>
              <div className="checkout-total-row">
                <span>Subtotal</span>
                <span>{currencyFormatter.format(subtotal)}</span>
              </div>
              {cuponAplicado && (
                <div className="checkout-total-row checkout-discount">
                  <span>Descuento ({cuponAplicado.codigo})</span>
                  <span>−{currencyFormatter.format(descuento)}</span>
                </div>
              )}
              <div className="checkout-total-row checkout-grand-total">
                <strong>Total final</strong>
                <strong>{currencyFormatter.format(total)}</strong>
              </div>
            </div>

            <form className="checkout-form" onSubmit={handleSubmit}>
              <label>
                Nombre completo
                <input name="nombre" type="text" autoComplete="name" required />
              </label>
              <label>
                Correo electrónico
                <input name="correo" type="email" autoComplete="email" required />
              </label>
              <label>
                Dirección de envío
                <input name="direccion" type="text" autoComplete="street-address" required />
              </label>
              <label>
                Método de pago simulado
                <select name="metodoPago" defaultValue="" required>
                  <option value="" disabled>Selecciona un método</option>
                  <option value="tarjeta">Tarjeta de crédito</option>
                  <option value="paypal">PayPal</option>
                </select>
              </label>
              <button className="checkout-submit" type="submit">
                Confirmar pedido
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  )
}

export default CheckoutModal
