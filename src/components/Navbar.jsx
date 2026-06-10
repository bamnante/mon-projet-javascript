import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar" id="main-navbar">
      <NavLink to="/" className="navbar__logo">
        <span className="navbar__logo-icon">🍽️</span>
        <span>l'écrin culinaire</span>
      </NavLink>

      <div className="navbar__links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `navbar__link ${isActive ? 'active' : ''}`
          }
          id="nav-home"
        >
          <span className="navbar__link-icon">🏠</span>
          <span>Accueil</span>
        </NavLink>

        <NavLink
          to="/ajouter"
          className={({ isActive }) =>
            `navbar__link navbar__link--add ${isActive ? 'active' : ''}`
          }
          id="nav-add"
        >
          <span className="navbar__link-icon">✨</span>
          <span>Nouvelle Recette</span>
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
