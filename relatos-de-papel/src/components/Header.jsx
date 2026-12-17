
import "../styles/Header.css";

function Header() {
  return (
    <header className="header">
      <a href="/" className="logo">
        Relatos de Papel
      </a>

      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar por título, autor, género..."
        />
        <span className="search-icon">⌕</span>
      </div>

      <nav className="header-nav">
        <a href="#">ES⌄</a>
        <a href="#">MI CUENTA</a>
        <a href="#" className="cart">
          🛒 2 artículos - 35,00€
        </a>
      </nav>
    </header>
  );
}

export default Header;
