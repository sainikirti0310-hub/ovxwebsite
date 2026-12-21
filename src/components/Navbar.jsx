function Navbar({ bagCount = 0 }) {
  return (
    <header className="navbar">
      <a href="/" className="brand">OVX.</a>

      <nav className="nav-links">
        <a href="#lips">SHOP</a>
        <a href="#mascara">MASCARA</a>
        <a href="#shade-finder">SHADE FINDER</a>
        <a href="#beauty-studio">BEAUTY STUDIO</a>
        <a href="#discover">DISCOVER</a>
      </nav>

      <div className="nav-actions">
        <button aria-label="Search">⌕</button>
        <button aria-label="Account">♙</button>
        <button aria-label="Shopping bag">BAG ({bagCount})</button>
      </div>
    </header>
  )
}

export default Navbar