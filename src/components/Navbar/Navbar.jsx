// Importa a imagem usada como logotipo da navegação.
import logo from '../../assets/logo.png'
// Importa o componente usado para criar links internos sem recarregar a página.
import { Link } from 'react-router-dom'
// Importa os estilos da barra de navegação.
import './Navbar.css'

// Componente que renderiza o menu principal da aplicação.
export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegação principal">
      <div className="navbar__inner">
        {/* Link do logotipo que leva à seção sobre. */}
        <Link className="navbar__brand" to="/#sobre" aria-label="SandSports - início">
          <img className="navbar__brand-icon" src={logo} alt="" aria-hidden="true" />
          <span className="navbar__brand-name">
            {/* Destaca visualmente a segunda parte do nome. */}
            SAND<span>SPORTS</span>
          </span>
        </Link>

        <div className="navbar__actions">
          <div className="navbar__links">
            {/* Links que levam às diferentes seções e páginas. */}
            <Link to="/#sobre">Início</Link>
            <Link to="/#modalidades">Modalidades</Link>
            <Link to="/clima">Clima</Link>
          </div>
          <Link className="navbar__cta" to="/cadastro">Cadastro</Link>
        </div>
      </div>
    </nav>
  )
}
