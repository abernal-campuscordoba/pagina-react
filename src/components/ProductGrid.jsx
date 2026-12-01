import ProductCard from './ProductCard.jsx'
import './ProductGrid.css'

function ProductGrid({ productos, onAddToCart, onSelectProduct }) {
  if (productos.length === 0) {
    return <p className="empty-catalog">No hay productos en esta categoría.</p>
  }

  return (
    <div className="product-grid">
      {productos.map((producto) => (
        <ProductCard
          key={producto.id}
          producto={producto}
          onAddToCart={onAddToCart}
          onSelectProduct={onSelectProduct}
        />
      ))}
    </div>
  )
}

export default ProductGrid
