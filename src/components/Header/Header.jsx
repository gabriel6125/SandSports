import logo from '../../assets/logo.png'
import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__brand" to="/#sobre" aria-label="SandSports - início">
          <img className="site-header__brand-icon" src={logo} alt="" aria-hidden="true" />
          <span className="site-header__brand-name">
            SAND<span>SPORTS</span>
          </span>
        </Link>

        <div className="site-header__actions">
          <nav className="site-header__nav" aria-label="Navegação principal">
            <Link to="/#sobre">Início</Link>
            <Link to="/#modalidades">Modalidades</Link>
            <Link to="/clima">Clima</Link>
          </nav>
          <Link className="site-header__cta" to="/cadastro">Cadastro</Link>
        </div>
      </div>
    </header>
  )
}
