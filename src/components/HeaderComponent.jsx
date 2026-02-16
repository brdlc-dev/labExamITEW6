import { NavLink } from 'react-router-dom';

function HeaderComponent() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container">
        <NavLink className="navbar-brand" to="/">Pamantasan ng Cabuyao</NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/students">Students</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default HeaderComponent;