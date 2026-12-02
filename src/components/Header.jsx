import { Link, NavLink } from "react-router"; // Link permet de naviguer entre les pages sans recharger entierement le site, NavLink permet de savoir si le lien correspond a la page actuel
import logo from "../assets/LOGO.png";

function Header() {
  return (
    <header>
      <Link to="/">
        <img src={logo} alt="Logo Kasa" />
      </Link>

      <nav>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/about">À Propos</NavLink>
      </nav>
    </header>
  );
}

export default Header;
