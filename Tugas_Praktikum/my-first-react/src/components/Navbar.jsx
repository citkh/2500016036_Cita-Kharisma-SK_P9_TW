
import { NavLink } from 'react-router-dom';

function Navbar() {

  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#22c55e' : '#eeeeee',
    fontWeight: isActive ? 'bold' : 'normal',
    padding: '8px 14px',
    borderRadius: '5px',
    backgroundColor: isActive
      ? 'rgba(34, 197, 94, 0.12)'
      : 'transparent'
  });

  return (
    <nav className="navbar">

      <NavLink to="/" end className="logo">
        Music<span>Time</span>
      </NavLink>

      <div className="nav-menu">

        <NavLink to="/" end style={linkStyle}>
          Home
        </NavLink>

        <NavLink to="/songs" style={linkStyle}>
          Songs
        </NavLink>

        <NavLink to="/about" style={linkStyle}>
          About
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;
