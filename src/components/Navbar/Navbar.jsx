import logo from '../../assets/logo.png'
import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegação principal">
      <div className="navbar__inner">
        <Link className="navbar__brand" to="/#sobre" aria-label="SandSports - início">
          <img className="navbar__brand-icon" src={logo} alt="" aria-hidden="true" />
          <span className="navbar__brand-name">
            SAND<span>SPORTS</span>
          </span>
        </Link>

        <div className="navbar__actions">
          <div className="navbar__links">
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
