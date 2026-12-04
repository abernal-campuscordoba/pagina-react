<<<<<<< HEAD
import { useEffect, useMemo, useRef, useState } from 'react'
=======
import { useEffect, useRef, useState } from 'react'
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
import Navbar from './components/Navbar.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import ProductModal from './components/ProductModal.jsx'
import CheckoutModal from './components/CheckoutModal.jsx'
<<<<<<< HEAD
import CompareModal from './components/CompareModal.jsx'
import OrdersModal from './components/OrdersModal.jsx'
import Footer from './components/Footer.jsx'
import initialProducts from './data/products.js'
=======
import ToastContainer from './components/ToastContainer.jsx'
import { products as initialProducts } from './data/products.js'
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
import './App.css'

const PRODUCTOS_POR_PAGINA = 12
const MAX_PRODUCTOS_COMPARAR = 3
const couponDiscounts = new Map([
  ['DESCUENTO10', 10],
  ['PROMO20', 20],
])

function getStoredStock() {
  try {
    const storedStock = JSON.parse(localStorage.getItem('tienda_stock') || '{}')

    if (!storedStock || typeof storedStock !== 'object' || Array.isArray(storedStock)) {
      return {}
    }

    return storedStock
  } catch (error) {
    console.error('No se pudo recuperar el inventario guardado.', error)
    return {}
  }
}

function getStoredCart(storedStock) {
  try {
    const storedCart = JSON.parse(localStorage.getItem('tienda_carrito') || '[]')

    if (!Array.isArray(storedCart)) return []

    const quantities = new Map()
    storedCart.forEach((item) => {
      const product = initialProducts.find((candidate) => candidate.id === item.id)
      const quantity = Number(item.cantidad)
      const availableStock = storedStock[product?.id] ?? product?.stock

      if (
        product &&
        Number.isInteger(quantity) &&
        quantity > 0 &&
        Number.isInteger(availableStock) &&
        availableStock > 0
      ) {
        quantities.set(
          product.id,
          Math.min(availableStock, (quantities.get(product.id) || 0) + quantity),
        )
      }
    })

    return initialProducts
      .filter((product) => quantities.has(product.id))
      .map((product) => ({
        ...product,
        cantidad: quantities.get(product.id),
      }))
  } catch (error) {
    console.error('No se pudo recuperar el carrito guardado.', error)
    return []
  }
}

function getStoredOrders() {
  try {
    const storedOrders = JSON.parse(localStorage.getItem('tienda_pedidos') || '[]')
    return Array.isArray(storedOrders) ? storedOrders : []
  } catch (error) {
    console.error('No se pudo recuperar el historial de pedidos.', error)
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
<<<<<<< HEAD
  const omitirPersistenciaStock = useRef(false)
  const omitirPersistenciaCarrito = useRef(false)
  const [pedidos, setPedidos] = useState(getStoredOrders)
  const [carrito, setCarrito] = useState(() => getStoredCart(getStoredStock()))
=======
  const [carrito, setCarrito] = useState(getStoredCart)
  const [favoritos, setFavoritos] = useState(getStoredFavorites)
  const [toasts, setToasts] = useState([])
  const toastTimeouts = useRef(new Map())
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
  const [productos, setProductos] = useState(() => {
    const storedStock = getStoredStock()
    const reservedQuantities = new Map(
      getStoredCart(storedStock).map((item) => [item.id, item.cantidad]),
    )

    return initialProducts.map((producto) => ({
      ...producto,
      stock:
        (Number.isInteger(storedStock[producto.id])
          ? Math.max(0, storedStock[producto.id])
          : producto.stock) - (reservedQuantities.get(producto.id) || 0),
    }))
  })
  const [cuponAplicado, setCuponAplicado] = useState(getStoredCoupon)
  const [categoriaActiva, setCategoriaActiva] = useState('Todas')
  const [busqueda, setBusqueda] = useState('')
  const [orden, setOrden] = useState('defecto')
<<<<<<< HEAD
  const [paginaActual, setPaginaActual] = useState(1)
=======
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const [checkoutAbierto, setCheckoutAbierto] = useState(false)
  const [compararIds, setCompararIds] = useState([])
  const [comparadorAbierto, setComparadorAbierto] = useState(false)
  const [pedidosAbiertos, setPedidosAbiertos] = useState(false)

  useEffect(
    () => () => {
      toastTimeouts.current.forEach((timeoutId) => clearTimeout(timeoutId))
      toastTimeouts.current.clear()
    },
    [],
  )

  useEffect(() => {
    if (omitirPersistenciaCarrito.current) {
      omitirPersistenciaCarrito.current = false
      return
    }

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
<<<<<<< HEAD
    if (omitirPersistenciaStock.current) {
      omitirPersistenciaStock.current = false
      return
    }

    const cantidadesReservadas = new Map(
      carrito.map((item) => [item.id, item.cantidad]),
    )
    const stockFisico = Object.fromEntries(
      productos.map((producto) => [
        producto.id,
        producto.stock + (cantidadesReservadas.get(producto.id) || 0),
      ]),
    )

    try {
      localStorage.setItem('tienda_stock', JSON.stringify(stockFisico))
    } catch (error) {
      console.error('No se pudo guardar el inventario.', error)
    }
  }, [productos, carrito])

  const categorias = useMemo(
    () => ['Todas', ...new Set(productos.map((producto) => producto.categoria))],
    [productos],
  )
  const conteosCategorias = useMemo(
    () => {
      const conteos = productos.reduce((resultado, producto) => {
        resultado[producto.categoria] = (resultado[producto.categoria] || 0) + 1
        return resultado
      }, {})
      conteos.Todas = productos.length
      return conteos
    },
    [productos],
  )
=======
    try {
      localStorage.setItem('tienda_favoritos', JSON.stringify(favoritos))
    } catch (error) {
      console.error('No se pudieron guardar los favoritos.', error)
    }
  }, [favoritos])

  const categorias = [...new Set(productos.map((producto) => producto.categoria))]
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
  const articulosEnCarrito = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0,
  )
  const productosFiltrados = useMemo(() => {
    let resultado =
      categoriaActiva === 'Todas'
        ? productos
        : productos.filter((producto) => producto.categoria === categoriaActiva)
    const termino = busqueda.trim().toLocaleLowerCase('es')

    if (termino) {
      resultado = resultado.filter(
        (producto) =>
          producto.nombre.toLocaleLowerCase('es').includes(termino) ||
          producto.descripcion.toLocaleLowerCase('es').includes(termino),
      )
    }

    if (orden === 'precio-asc') {
      return [...resultado].sort((a, b) => a.precio - b.precio)
    }
    if (orden === 'precio-desc') {
      return [...resultado].sort((a, b) => b.precio - a.precio)
    }
    if (orden === 'disponibles') {
      return [...resultado].sort((a, b) => b.stock - a.stock)
    }
    return resultado
  }, [productos, categoriaActiva, busqueda, orden])
  const totalPaginas = Math.ceil(productosFiltrados.length / PRODUCTOS_POR_PAGINA)
  const productosPagina = productosFiltrados.slice(
    (paginaActual - 1) * PRODUCTOS_POR_PAGINA,
    paginaActual * PRODUCTOS_POR_PAGINA,
  )

  function cambiarCategoria(categoria) {
    setCategoriaActiva(categoria)
    setPaginaActual(1)
  }

  function cambiarBusqueda(valor) {
    setBusqueda(valor)
    setPaginaActual(1)
  }

  function cambiarOrden(nuevoOrden) {
    setOrden(nuevoOrden)
    setPaginaActual(1)
  }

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

  function toggleComparar(productoId) {
    setCompararIds((idsActuales) => {
      if (idsActuales.includes(productoId)) {
        return idsActuales.filter((id) => id !== productoId)
      }
      if (idsActuales.length >= MAX_PRODUCTOS_COMPARAR) return idsActuales
      return [...idsActuales, productoId]
    })
  }

  function quitarDeComparacion(productoId) {
    if (compararIds.length <= 2) setComparadorAbierto(false)
    toggleComparar(productoId)
  }

  function limpiarComparacion() {
    setCompararIds([])
    setComparadorAbierto(false)
  }

  function handleSelectProduct(producto) {
    setProductoSeleccionado(producto.id)
  }

  function completarCompra(datosCliente) {
    const pedido = {
      id: datosCliente.numeroPedido,
      fecha: new Intl.DateTimeFormat('es-ES', {
        dateStyle: 'long',
        timeStyle: 'short',
      }).format(new Date()),
      cliente: {
        nombre: datosCliente.nombre,
        direccion: datosCliente.direccion,
      },
      articulos: datosCliente.articulos,
      descuento: datosCliente.descuento,
      total: datosCliente.total,
    }
    const pedidosActualizados = [pedido, ...pedidos]
    setPedidos(pedidosActualizados)
    setCarrito([])
    setCuponAplicado(null)

    try {
      localStorage.setItem('tienda_stock', JSON.stringify(
        Object.fromEntries(productos.map((producto) => [producto.id, producto.stock])),
      ))
      localStorage.setItem('tienda_pedidos', JSON.stringify(pedidosActualizados))
      localStorage.removeItem('tienda_carrito')
      localStorage.removeItem('tienda_cupon')
    } catch (error) {
      console.error('No se pudo guardar la compra confirmada.', error)
    }
<<<<<<< HEAD
    return pedido
  }

  function restaurarTienda() {
    if (!window.confirm('¿Quieres restaurar la tienda demo? Se borrarán carrito, stock y pedidos guardados.')) {
      return
    }

    try {
      ;['tienda_carrito', 'tienda_cupon', 'tienda_stock', 'tienda_pedidos'].forEach(
        (clave) => localStorage.removeItem(clave),
      )
    } catch (error) {
      console.error('No se pudo borrar el estado guardado de la tienda.', error)
    }

    omitirPersistenciaStock.current = true
    omitirPersistenciaCarrito.current = true
    setProductos(initialProducts)
    setCarrito([])
    setCuponAplicado(null)
    setPedidos([])
    setCompararIds([])
    setCategoriaActiva('Todas')
    setBusqueda('')
    setOrden('defecto')
    setPaginaActual(1)
    setProductoSeleccionado(null)
    setCarritoAbierto(false)
    setCheckoutAbierto(false)
    setComparadorAbierto(false)
    setPedidosAbiertos(false)
=======
    mostrarToast('¡Pedido confirmado con éxito!')
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
  }

  const productoDelModal = productos.find(
    (producto) => producto.id === productoSeleccionado,
  )
<<<<<<< HEAD
  const productosComparar = compararIds
    .map((id) => productos.find((producto) => producto.id === id))
    .filter(Boolean)
=======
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
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b

  return (
    <div className="app-shell">
      <Navbar
        categorias={categorias}
        conteosCategorias={conteosCategorias}
        categoriaActiva={categoriaActiva}
<<<<<<< HEAD
        onChangeCategory={cambiarCategoria}
=======
        onChangeCategory={setCategoriaActiva}
        favoriteCount={favoritos.length}
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
        cartCount={articulosEnCarrito}
        onOpenCart={() => setCarritoAbierto(true)}
        orderCount={pedidos.length}
        onOpenOrders={() => setPedidosAbiertos(true)}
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
<<<<<<< HEAD
            <span className="product-total">Mostrando {productosFiltrados.length} productos{categoriaActiva !== 'Todas' ? ` en ${categoriaActiva}` : ''}</span>
          </div>
          <div className="catalog-tools">
            <label className="search-field">
              <span className="visually-hidden">Buscar productos</span>
              <input
                type="search"
                placeholder="Buscar productos..."
                value={busqueda}
                onChange={(event) => cambiarBusqueda(event.target.value)}
              />
              {busqueda && (
                <button type="button" onClick={() => cambiarBusqueda('')} aria-label="Limpiar búsqueda">
                  ✕
                </button>
              )}
            </label>
            <label className="sort-field">
              <span>Ordenar:</span>
              <select value={orden} onChange={(event) => cambiarOrden(event.target.value)}>
                <option value="defecto">Por defecto</option>
                <option value="precio-asc">Precio: menor a mayor</option>
                <option value="precio-desc">Precio: mayor a menor</option>
                <option value="disponibles">Más disponibles</option>
              </select>
            </label>
          </div>
          <ProductGrid
            productos={productosPagina}
            onAddToCart={agregarAlCarrito}
            onSelectProduct={handleSelectProduct}
            compararIds={compararIds}
            onToggleCompare={toggleComparar}
            paginaActual={paginaActual}
            totalPaginas={totalPaginas}
            onChangePage={setPaginaActual}
=======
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
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
          />
        </section>
      </main>
      <Footer onRestore={restaurarTienda} />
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
<<<<<<< HEAD
      {compararIds.length > 0 && (
        <aside className="compare-bar" aria-label="Productos seleccionados para comparar">
          <div className="compare-bar-items">
            <strong>{compararIds.length}/3</strong>
            {productosComparar.map((producto) => (
              <button
                className="compare-bar-product"
                type="button"
                key={producto.id}
                onClick={() => quitarDeComparacion(producto.id)}
                aria-label={`Quitar ${producto.nombre} de comparación`}
              >
                <img src={producto.imagen} alt="" />
                <span>{producto.nombre}</span>
                <span aria-hidden="true">×</span>
              </button>
            ))}
          </div>
          <div className="compare-bar-actions">
            <button type="button" className="compare-clear" onClick={limpiarComparacion}>Limpiar</button>
            <button
              type="button"
              className="compare-open"
              onClick={() => setComparadorAbierto(true)}
              disabled={compararIds.length < 2}
            >
              Comparar ahora
            </button>
          </div>
        </aside>
      )}
      <CompareModal
        isOpen={comparadorAbierto}
        productos={productosComparar}
        onClose={() => setComparadorAbierto(false)}
        onRemoveProduct={quitarDeComparacion}
        onAddToCart={agregarAlCarrito}
      />
      <OrdersModal
        isOpen={pedidosAbiertos}
        pedidos={pedidos}
        onClose={() => setPedidosAbiertos(false)}
      />
=======
      <ToastContainer toasts={toasts} onClose={cerrarToast} />
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
    </div>
  )
}

export default App
