import '../layout/Navbar.css'
import logo from "../../assets/logo.jpg"
function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-content">
       <div className="logo-area">
    <img src= {logo} alt="Logo Marqui" />
    <span>Marcenaria Marqui</span>
  </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#sobre">Sobre</a>
          <a href="#servicos">Serviços</a>
          <a href="#portfolio">Portfólio</a>
          <a href="#contato">Contato</a>
          <a href="#contato" className="btn-nav">Orçamento</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;