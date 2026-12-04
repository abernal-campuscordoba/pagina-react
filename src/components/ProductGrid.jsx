import ProductCard from './ProductCard.jsx'
import './ProductGrid.css'

function ProductGrid({
  productos,
  favoritos,
  categoriaActiva,
  onAddToCart,
  onSelectProduct,
  onToggleFavorite,
  onClearFilters,
}) {
  if (productos.length === 0) {
    return (
      <div className="empty-catalog">
        <p>
          {categoriaActiva === 'Favoritos' && favoritos.length === 0
            ? 'Aún no tienes favoritos. Marca productos con el corazón para guardarlos aquí.'
            : 'No encontramos productos con esos filtros.'}
        </p>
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
          esFavorito={favoritos.includes(producto.id)}
          onAddToCart={onAddToCart}
          onSelectProduct={onSelectProduct}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}

export default ProductGrid
