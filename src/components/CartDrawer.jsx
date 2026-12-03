import { useEffect, useState } from 'react'
import './CartDrawer.css'

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
})

function CartDrawer({
  isOpen,
  onClose,
  carrito,
  productos,
  cuponAplicado,
  onChangeQuantity,
  onRemoveProduct,
  onApplyCoupon,
  onRemoveCoupon,
  onOpenCheckout,
}) {
  const [codigoCupon, setCodigoCupon] = useState('')
  const [mensajeCupon, setMensajeCupon] = useState(null)
  const subtotal = carrito.reduce(
    (total, producto) => total + producto.precio * producto.cantidad,
    0,
  )
  const descuento = cuponAplicado
    ? (subtotal * cuponAplicado.descuento) / 100
    : 0

  useEffect(() => {
    if (!isOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  function handleApplyCoupon(event) {
    event.preventDefault()
    const applied = onApplyCoupon(codigoCupon)
    setMensajeCupon(
      applied
        ? { tipo: 'success', texto: 'Cupón aplicado correctamente.' }
        : { tipo: 'error', texto: 'El cupón no es válido.' },
    )
    if (applied) setCodigoCupon('')
  }

  function handleRemoveCoupon() {
    onRemoveCoupon()
    setMensajeCupon({ tipo: 'success', texto: 'Cupón eliminado.' })
  }

  return (
    <div className={`cart-drawer-layer ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <button
        className="cart-drawer-backdrop"
        type="button"
        aria-label="Cerrar carrito"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
      />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        inert={!isOpen}
      >
        <div className="cart-drawer-header">
          <div>
            <p className="eyebrow">Tu selección</p>
            <h2 id="cart-drawer-title">Tu carrito</h2>
          </div>
          <button className="cart-drawer-close" type="button" onClick={onClose} aria-label="Cerrar carrito">
            ×
          </button>
        </div>

        {carrito.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon" aria-hidden="true">♡</span>
            <h3>Tu carrito está vacío</h3>
            <p>Explora el catálogo y añade algo que te encante.</p>
            <button type="button" className="cart-continue-button" onClick={onClose}>
              Explorar catálogo
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {carrito.map((item) => {
                const stockDisponible =
                  productos.find((producto) => producto.id === item.id)?.stock || 0

                return (
                  <article className="cart-item" key={item.id}>
                    <img className="cart-item-image" src={item.imagen} alt="" />
                    <div className="cart-item-details">
                      <div className="cart-item-heading">
                        <h3>{item.nombre}</h3>
                        <button
                          className="cart-item-remove"
                          type="button"
                          onClick={() => onRemoveProduct(item.id)}
                          aria-label={`Eliminar ${item.nombre} del carrito`}
                        >
                          Eliminar
                        </button>
                      </div>
                      <p className="cart-item-price">
                        {currencyFormatter.format(item.precio)} / unidad
                      </p>
                      <div className="cart-item-footer">
                        <div className="quantity-control" aria-label={`Cantidad de ${item.nombre}`}>
                          <button
                            type="button"
                            onClick={() => onChangeQuantity(item.id, -1)}
                            aria-label={`Quitar una unidad de ${item.nombre}`}
                          >
                            −
                          </button>
                          <span>{item.cantidad}</span>
                          <button
                            type="button"
                            onClick={() => onChangeQuantity(item.id, 1)}
                            disabled={stockDisponible <= 0}
                            aria-label={`Añadir una unidad de ${item.nombre}`}
                          >
                            +
                          </button>
                        </div>
                        <strong>{currencyFormatter.format(item.precio * item.cantidad)}</strong>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="cart-summary">
              <form className="coupon-form" onSubmit={handleApplyCoupon}>
                <label htmlFor="coupon-code">Código de descuento</label>
                <div className="coupon-input-row">
                  <input
                    id="coupon-code"
                    type="text"
                    value={codigoCupon}
                    onChange={(event) => setCodigoCupon(event.target.value)}
                    placeholder="Introduce tu cupón"
                    autoComplete="off"
                  />
                  <button type="submit">Aplicar</button>
                </div>
                {mensajeCupon && (
                  <p className={`coupon-message is-${mensajeCupon.tipo}`} role="status">
                    {mensajeCupon.texto}
                  </p>
                )}
              </form>

              {cuponAplicado && (
                <div className="applied-coupon">
                  <span>{cuponAplicado.codigo} ({cuponAplicado.descuento}%)</span>
                  <button type="button" onClick={handleRemoveCoupon}>Quitar cupón</button>
                </div>
              )}

              <div className="cart-total-row">
                <span>Subtotal</span>
                <span>{currencyFormatter.format(subtotal)}</span>
              </div>
              {cuponAplicado && (
                <div className="cart-total-row cart-discount-row">
                  <span>Descuento</span>
                  <span>−{currencyFormatter.format(descuento)}</span>
                </div>
              )}
              <div className="cart-total-row cart-grand-total">
                <strong>Total final</strong>
                <strong>{currencyFormatter.format(subtotal - descuento)}</strong>
              </div>
              <button className="checkout-button" type="button" onClick={onOpenCheckout}>
                Finalizar compra
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
