import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-md navbar-custom px-3">
      <span className="navbar-brand navbar-brand-custom">anxibed tasks</span> 
      <button
        className="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#main-nav"
        aria-controls="main-nav"
        aria-expanded="false"
        aria-label="Toggle navigation"
        style={{ filter: 'none' }}
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="main-nav">
        <ul className="navbar-nav ms-auto gap-2">
          <li className="nav-item">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                'nav-link nav-link-custom' + (isActive ? ' active' : '')
              }
            >
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                'nav-link nav-link-custom' + (isActive ? ' active' : '')
              }
            >
              About
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
