import ProductCard from './ProductCard.jsx'
import './ProductGrid.css'

function ProductGrid({
  productos,
<<<<<<< HEAD
  onAddToCart,
  onSelectProduct,
  compararIds,
  onToggleCompare,
  paginaActual,
  totalPaginas,
  onChangePage,
=======
  favoritos,
  categoriaActiva,
  onAddToCart,
  onSelectProduct,
  onToggleFavorite,
  onClearFilters,
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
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
<<<<<<< HEAD
    <>
      <div className="product-grid">
        {productos.map((producto) => (
          <ProductCard
            key={producto.id}
            producto={producto}
            onAddToCart={onAddToCart}
            onSelectProduct={onSelectProduct}
            isCompared={compararIds.includes(producto.id)}
            onToggleCompare={onToggleCompare}
            compareLimitReached={compararIds.length >= 3}
          />
        ))}
      </div>
      {totalPaginas > 1 && (
        <nav className="pagination" aria-label="Paginación del catálogo">
          <button
            type="button"
            onClick={() => onChangePage(paginaActual - 1)}
            disabled={paginaActual === 1}
          >
            Anterior
          </button>
          {Array.from({ length: totalPaginas }, (_, index) => index + 1).map((pagina) => (
            <button
              type="button"
              key={pagina}
              className={pagina === paginaActual ? 'is-active' : ''}
              aria-current={pagina === paginaActual ? 'page' : undefined}
              onClick={() => onChangePage(pagina)}
            >
              {pagina}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onChangePage(paginaActual + 1)}
            disabled={paginaActual === totalPaginas}
          >
            Siguiente
          </button>
        </nav>
      )}
    </>
=======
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
>>>>>>> 4265be3814e2ea42fd433bd8317d0756623de61b
  )
}

export default ProductGrid
