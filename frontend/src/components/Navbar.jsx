import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">

        <NavLink to="/dashboard" className="logo">
          Job Application Tracker
        </NavLink>

        <div className="nav-links">

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/applications"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Applications
          </NavLink>

          <NavLink
            to="/add"
            className="add-btn"
          >
            Add Application
          </NavLink>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;