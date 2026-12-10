import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <NavLink className="brand" to="/" aria-label="Bus Booking home">
          <span className="brand-mark" aria-hidden="true">B</span>
          <span>Bus Booking</span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/schedules">Bus schedules</NavLink>
        </div>
      </nav>
    </header>
  );
}
