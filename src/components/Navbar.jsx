import './Navbar.css'

function Navbar({
  categorias,
  categoriaActiva,
  onChangeCategory,
  favoriteCount,
  cartCount,
  onOpenCart,
}) {
  return (
    <header className="site-header">
      <div className="navbar">
        <a className="brand" href="#" aria-label="Nóva, inicio">
          <span className="brand-mark" aria-hidden="true">
            n.
          </span>
          <span>Nóva</span>
        </a>

        <nav className="category-nav" aria-label="Filtrar por categoría">
          <button
            className={`category-link ${categoriaActiva === 'Todas' ? 'is-active' : ''}`}
            type="button"
            onClick={() => onChangeCategory('Todas')}
            aria-pressed={categoriaActiva === 'Todas'}
          >
            Todas
          </button>
          {categorias.map((categoria) => (
            <button
              className={`category-link ${categoriaActiva === categoria ? 'is-active' : ''}`}
              key={categoria}
              type="button"
              onClick={() => onChangeCategory(categoria)}
              aria-pressed={categoriaActiva === categoria}
            >
              {categoria}
            </button>
          ))}
          <button
            className={`category-link ${categoriaActiva === 'Favoritos' ? 'is-active' : ''}`}
            type="button"
            onClick={() => onChangeCategory('Favoritos')}
            aria-pressed={categoriaActiva === 'Favoritos'}
          >
            Favoritos ({favoriteCount})
          </button>
        </nav>

        <button
          className="cart-button"
          type="button"
          aria-label={`Carrito, ${cartCount} artículos`}
          onClick={onOpenCart}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="cart-icon"
          >
            <path
              d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="10" cy="19" r="1.2" fill="currentColor" />
            <circle cx="18" cy="19" r="1.2" fill="currentColor" />
          </svg>
          <span>Carrito</span>
          <span className="cart-count" aria-live="polite">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  )
}

export default Navbar
