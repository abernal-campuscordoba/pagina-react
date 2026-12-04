import './Footer.css'

function Footer({ onRestore }) {
  return (
    <footer className="site-footer">
      <span>Nóva · Tienda demo</span>
      <button type="button" onClick={onRestore}>Restaurar tienda (Demo)</button>
    </footer>
  )
}

export default Footer
