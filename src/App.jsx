import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import ProductModal from './components/ProductModal.jsx'
import CheckoutModal from './components/CheckoutModal.jsx'
import ToastContainer from './components/ToastContainer.jsx'
import { products as initialProducts } from './data/products.js'
import './App.css'

const couponDiscounts = new Map([
  ['DESCUENTO10', 10],
  ['PROMO20', 20],
])

function getStoredCart() {
  try {
    const storedCart = JSON.parse(localStorage.getItem('tienda_carrito') || '[]')

    if (!Array.isArray(storedCart)) return []

    const quantities = new Map()
    storedCart.forEach((item) => {
      const product = initialProducts.find((candidate) => candidate.id === item.id)
      const quantity = Number(item.cantidad)

      if (product && Number.isInteger(quantity) && quantity > 0) {
        quantities.set(
          product.id,
          Math.min(product.stock, (quantities.get(product.id) || 0) + quantity),
        )
      }
    })

    return initialProducts
      .filter((product) => quantities.has(product.id))
      .map((product) => ({ ...product, cantidad: quantities.get(product.id) }))
  } catch (error) {
    console.error('No se pudo recuperar el carrito guardado.', error)
    return []
  }
}

function getStoredCoupon() {
  try {
    const code = localStorage.getItem('tienda_cupon')
    const discount = couponDiscounts.get(code)

    return discount ? { codigo: code, descuento: discount } : null
  } catch (error) {
    console.error('No se pudo recuperar el cupón guardado.', error)
    return null
  }
}

function getStoredFavorites() {
  try {
    const storedFavorites = JSON.parse(
      localStorage.getItem('tienda_favoritos') || '[]',
    )

    if (!Array.isArray(storedFavorites)) return []

    return [...new Set(
      storedFavorites.filter((id) =>
        initialProducts.some((producto) => producto.id === id),
      ),
    )]
  } catch (error) {
    console.error('No se pudieron recuperar los favoritos guardados.', error)
    return []
  }
}

function App() {
  const [carrito, setCarrito] = useState(getStoredCart)
  const [favoritos, setFavoritos] = useState(getStoredFavorites)
  const [toasts, setToasts] = useState([])
  const toastTimeouts = useRef(new Map())
  const [productos, setProductos] = useState(() => {
    const reservedQuantities = new Map(
      carrito.map((item) => [item.id, item.cantidad]),
    )

    return initialProducts.map((producto) => ({
      ...producto,
      stock: producto.stock - (reservedQuantities.get(producto.id) || 0),
    }))
  })
  const [cuponAplicado, setCuponAplicado] = useState(getStoredCoupon)
  const [categoriaActiva, setCategoriaActiva] = useState('Todas')
  const [busqueda, setBusqueda] = useState('')
  const [orden, setOrden] = useState('defecto')
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const [checkoutAbierto, setCheckoutAbierto] = useState(false)

  useEffect(
    () => () => {
      toastTimeouts.current.forEach((timeoutId) => clearTimeout(timeoutId))
      toastTimeouts.current.clear()
    },
    [],
  )

  useEffect(() => {
    try {
      localStorage.setItem('tienda_carrito', JSON.stringify(carrito))
    } catch (error) {
      console.error('No se pudo guardar el carrito.', error)
    }
  }, [carrito])

  useEffect(() => {
    try {
      if (cuponAplicado) {
        localStorage.setItem('tienda_cupon', cuponAplicado.codigo)
      } else {
        localStorage.removeItem('tienda_cupon')
      }
    } catch (error) {
      console.error('No se pudo guardar el cupón.', error)
    }
  }, [cuponAplicado])

  useEffect(() => {
    try {
      localStorage.setItem('tienda_favoritos', JSON.stringify(favoritos))
    } catch (error) {
      console.error('No se pudieron guardar los favoritos.', error)
    }
  }, [favoritos])

  const categorias = [...new Set(productos.map((producto) => producto.categoria))]
  const articulosEnCarrito = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0,
  )

  function cerrarToast(id) {
    const timeoutId = toastTimeouts.current.get(id)
    if (timeoutId !== undefined) clearTimeout(timeoutId)
    toastTimeouts.current.delete(id)
    setToasts((toastsActuales) => toastsActuales.filter((toast) => toast.id !== id))
  }

  function mostrarToast(mensaje, tipo = 'success') {
    const id = Date.now() + Math.random()
    setToasts((toastsActuales) => [...toastsActuales, { id, mensaje, tipo }])
    toastTimeouts.current.set(
      id,
      setTimeout(() => cerrarToast(id), 3000),
    )
  }

  function agregarAlCarrito(producto) {
    const productoDisponible = productos.find((item) => item.id === producto.id)

    if (!productoDisponible) return
    if (productoDisponible.stock <= 0) {
      mostrarToast('Has alcanzado el stock máximo disponible', 'warning')
      return
    }

    setProductos((productosActuales) =>
      productosActuales.map((item) =>
        item.id === producto.id ? { ...item, stock: item.stock - 1 } : item,
      ),
    )
    setCarrito((carritoActual) => {
      const productoEnCarrito = carritoActual.find((item) => item.id === producto.id)

      if (productoEnCarrito) {
        return carritoActual.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item,
        )
      }

      return [...carritoActual, { ...productoDisponible, cantidad: 1 }]
    })
    mostrarToast('✓ Producto añadido al carrito')
  }

  function cambiarCantidad(productoId, delta) {
    if (delta !== 1 && delta !== -1) return

    const producto = productos.find((item) => item.id === productoId)
    const productoEnCarrito = carrito.find((item) => item.id === productoId)

    if (!producto || !productoEnCarrito) return
    if (delta === 1 && producto.stock <= 0) {
      mostrarToast('Has alcanzado el stock máximo disponible', 'warning')
      return
    }

    setProductos((productosActuales) =>
      productosActuales.map((item) =>
        item.id === productoId ? { ...item, stock: item.stock - delta } : item,
      ),
    )
    setCarrito((carritoActual) =>
      carritoActual.flatMap((item) => {
        if (item.id !== productoId) return [item]
        const cantidad = item.cantidad + delta
        return cantidad > 0 ? [{ ...item, cantidad }] : []
      }),
    )
  }

  function eliminarDelCarrito(productoId) {
    const productoEnCarrito = carrito.find((item) => item.id === productoId)
    if (!productoEnCarrito) return

    setProductos((productosActuales) =>
      productosActuales.map((item) =>
        item.id === productoId
          ? { ...item, stock: item.stock + productoEnCarrito.cantidad }
          : item,
      ),
    )
    setCarrito((carritoActual) =>
      carritoActual.filter((item) => item.id !== productoId),
    )
    mostrarToast('Producto eliminado del carrito', 'info')
  }

  function aplicarCupon(codigo) {
    const normalizedCode = codigo.trim().toUpperCase()
    const descuento = couponDiscounts.get(normalizedCode)

    if (!descuento) return false

    setCuponAplicado({ codigo: normalizedCode, descuento })
    mostrarToast('Cupón aplicado correctamente')
    return true
  }

  function quitarCupon() {
    setCuponAplicado(null)
    mostrarToast('Cupón aplicado correctamente')
  }

  function toggleFavorito(productoId) {
    setFavoritos((favoritosActuales) =>
      favoritosActuales.includes(productoId)
        ? favoritosActuales.filter((id) => id !== productoId)
        : [...favoritosActuales, productoId],
    )
  }

  function handleSelectProduct(producto) {
    setProductoSeleccionado(producto.id)
  }

  function completarCompra() {
    setCarrito([])
    setCuponAplicado(null)

    try {
      localStorage.removeItem('tienda_carrito')
      localStorage.removeItem('tienda_cupon')
    } catch (error) {
      console.error('No se pudo limpiar la compra guardada.', error)
    }
    mostrarToast('¡Pedido confirmado con éxito!')
  }

  const productoDelModal = productos.find(
    (producto) => producto.id === productoSeleccionado,
  )
  const terminoBusqueda = busqueda.trim().toLowerCase()
  const productosFiltrados = productos
    .filter((producto) => {
      const coincideCategoria =
        categoriaActiva === 'Todas' ||
        (categoriaActiva === 'Favoritos'
          ? favoritos.includes(producto.id)
          : producto.categoria === categoriaActiva)
      const coincideBusqueda =
        !terminoBusqueda ||
        `${producto.nombre} ${producto.descripcion}`
          .toLowerCase()
          .includes(terminoBusqueda)

      return coincideCategoria && coincideBusqueda
    })
    .sort((productoA, productoB) => {
      if (orden === 'precio-asc') return productoA.precio - productoB.precio
      if (orden === 'precio-desc') return productoB.precio - productoA.precio
      if (orden === 'disponibles') {
        return Number(productoB.stock > 0) - Number(productoA.stock > 0)
      }
      return 0
    })

  return (
    <div className="app-shell">
      <Navbar
        categorias={categorias}
        categoriaActiva={categoriaActiva}
        onChangeCategory={setCategoriaActiva}
        favoriteCount={favoritos.length}
        cartCount={articulosEnCarrito}
        onOpenCart={() => setCarritoAbierto(true)}
      />

      <main className="store-content">
        <section className="store-intro" aria-labelledby="catalog-title">
          <p className="eyebrow">Una selección para tu día a día</p>
          <h1 id="catalog-title">Encuentra algo que te encante.</h1>
          <p className="store-description">
            Objetos útiles, diseño cuidado y pequeños detalles para hacer más
            especial cada espacio.
          </p>
        </section>

        <section className="catalog" aria-label="Catálogo de productos">
          <div className="catalog-heading">
            <div>
              <p className="eyebrow">Explora la tienda</p>
              <h2>{categoriaActiva === 'Todas' ? 'Nuestros productos' : categoriaActiva}</h2>
            </div>
          </div>
          <div className="catalog-toolbar">
            <div className="search-field">
              <label className="visually-hidden" htmlFor="product-search">
                Buscar productos
              </label>
              <input
                id="product-search"
                type="text"
                placeholder="Buscar productos..."
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
              />
              {busqueda && (
                <button
                  className="clear-search"
                  type="button"
                  aria-label="Limpiar búsqueda"
                  onClick={() => setBusqueda('')}
                >
                  ✕
                </button>
              )}
            </div>
            <label className="sort-field">
              <span>Ordenar por</span>
              <select value={orden} onChange={(event) => setOrden(event.target.value)}>
                <option value="defecto">Orden predeterminado</option>
                <option value="precio-asc">Precio: menor a mayor</option>
                <option value="precio-desc">Precio: mayor a menor</option>
                <option value="disponibles">Disponibilidad</option>
              </select>
            </label>
            <span className="product-total" aria-live="polite">
              Mostrando {productosFiltrados.length} productos
            </span>
          </div>
          <ProductGrid
            productos={productosFiltrados}
            favoritos={favoritos}
            categoriaActiva={categoriaActiva}
            onAddToCart={agregarAlCarrito}
            onSelectProduct={handleSelectProduct}
            onToggleFavorite={toggleFavorito}
            onClearFilters={() => {
              setBusqueda('')
              setCategoriaActiva('Todas')
            }}
          />
        </section>
      </main>
      <CartDrawer
        isOpen={carritoAbierto}
        onClose={() => setCarritoAbierto(false)}
        carrito={carrito}
        cuponAplicado={cuponAplicado}
        onChangeQuantity={cambiarCantidad}
        onRemoveProduct={eliminarDelCarrito}
        onApplyCoupon={aplicarCupon}
        onRemoveCoupon={quitarCupon}
        onOpenCheckout={() => {
          setCarritoAbierto(false)
          setCheckoutAbierto(true)
        }}
      />
      <ProductModal
        producto={productoDelModal}
        onClose={() => setProductoSeleccionado(null)}
        onAddToCart={agregarAlCarrito}
        favoritos={favoritos}
        onToggleFavorite={toggleFavorito}
      />
      {checkoutAbierto && (
        <CheckoutModal
          isOpen={checkoutAbierto}
          onClose={() => setCheckoutAbierto(false)}
          carrito={carrito}
          cuponAplicado={cuponAplicado}
          onCompletePurchase={completarCompra}
        />
      )}
      <ToastContainer toasts={toasts} onClose={cerrarToast} />
    </div>
  )
}

export default App
