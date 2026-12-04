import ProductCard from './ProductCard.jsx'
import './ProductGrid.css'

function ProductGrid({ productos, onAddToCart, onSelectProduct, onClearFilters }) {
  if (productos.length === 0) {
    return (
      <div className="empty-catalog">
        <p>No encontramos productos con esos filtros.</p>
        <button type="button" onClick={onClearFilters}>
          Limpiar filtros
        </button>
      </div>
    )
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
