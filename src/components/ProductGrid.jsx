import ProductCard from './ProductCard.jsx'
import './ProductGrid.css'

function ProductGrid({
  productos,
  onAddToCart,
  onSelectProduct,
  compararIds,
  onToggleCompare,
  paginaActual,
  totalPaginas,
  onChangePage,
}) {
  if (productos.length === 0) {
    return <p className="empty-catalog">No hay productos en esta categoría.</p>
  }

  return (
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
  )
}

export default ProductGrid
