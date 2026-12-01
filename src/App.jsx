import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import initialProducts from './data/products.js'
import './App.css'

function App() {
  const [productos, setProductos] = useState(initialProducts)
  const [carrito, setCarrito] = useState([])
  const [categoriaActiva, setCategoriaActiva] = useState('Todas')

  const categorias = [...new Set(productos.map((producto) => producto.categoria))]
  const articulosEnCarrito = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0,
  )

  function handleAddToCart(productoId) {
    const producto = productos.find((item) => item.id === productoId)

    if (!producto || producto.stock === 0) return

    setProductos((productosActuales) =>
      productosActuales.map((item) =>
        item.id === productoId ? { ...item, stock: item.stock - 1 } : item,
      ),
    )
    setCarrito((carritoActual) => {
      const productoEnCarrito = carritoActual.find((item) => item.id === productoId)

      if (productoEnCarrito) {
        return carritoActual.map((item) =>
          item.id === productoId ? { ...item, cantidad: item.cantidad + 1 } : item,
        )
      }

      return [...carritoActual, { ...producto, cantidad: 1 }]
    })
  }

  function handleSelectProduct(producto) {
    console.log('Producto seleccionado:', producto)
  }

  const productosFiltrados =
    categoriaActiva === 'Todas'
      ? productos
      : productos.filter((producto) => producto.categoria === categoriaActiva)

  return (
    <div className="app-shell">
      <Navbar
        categorias={categorias}
        categoriaActiva={categoriaActiva}
        onChangeCategory={setCategoriaActiva}
        cartCount={articulosEnCarrito}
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
            <span className="product-total">
              {productosFiltrados.length} productos
            </span>
          </div>
          <ProductGrid
            productos={productosFiltrados}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
          />
        </section>
      </main>
    </div>
  )
}

export default App
