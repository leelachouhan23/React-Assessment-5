import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Crypto Dashboard</h2>

      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "active-link" : "")}
      >
        Home
      </NavLink>
    </nav>
  );
}

export default Navbar;