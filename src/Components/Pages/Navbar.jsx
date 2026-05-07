import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
export default function Navbar() {

  const navigate = useNavigate();

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // 🔥 check token on load + update
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);

    // 🔁 listen for changes (login/logout)
    const handleStorage = () => {
      const token = localStorage.getItem("token");
      setIsAuthenticated(!!token);
    };

    window.addEventListener("storage", handleStorage);

    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // 🔥 logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);   // तुरंत update
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white navbar-light shadow sticky-top p-0">

        <Link to="/" className="navbar-brand d-flex align-items-center px-4 px-lg-5">
          <h2 className="m-0 text-primary">
            <i className="fa fa-book me-3"></i>E-LEARNING
          </h2>
        </Link>

        <button
          type="button"
          className="navbar-toggler me-4"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarCollapse">

          <div className="navbar-nav ms-auto p-4 p-lg-0">
            <NavLink to="/" className="nav-item nav-link">Home</NavLink>
            <NavLink to="/about" className="nav-item nav-link">About</NavLink>
            <NavLink
  to="/courses"
  className="nav-item nav-link"
  onClick={(e)=>{
    const token = localStorage.getItem("token");
    if(!token){
      e.preventDefault();
      window.location.href="/login";
    }
  }}
>
  Courses
</NavLink>

            <div className="nav-item dropdown">
              <span className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
                Pages
              </span>

              <div className="dropdown-menu fade-down m-0">
                <NavLink to="/team" className="dropdown-item">Our Team</NavLink>
                <NavLink to="/testimonial" className="dropdown-item">Testimonial</NavLink>
                <NavLink to="/feedback" className="dropdown-item">Feedback</NavLink>
                <NavLink to="/mooc" className="dropdown-item">MOOC Test</NavLink>
              </div>
            </div>

            <NavLink to="/contact" className="nav-item nav-link">Contact</NavLink>
          </div>
        <NavLink
  to="/live"
  className="live-btn"
  onClick={(e)=>{
    const token = localStorage.getItem("token");
    if(!token){
      e.preventDefault();
      window.location.href="/login";
    }
  }}
>
  Live Classes
</NavLink>

          {/* 🔐 LOGIN / LOGOUT */}

          <div className="d-flex align-items-center me-4" style={{ height: "100%" }}>

  {isAuthenticated ? (
    <>
      <NavLink to="/profile" className="nav-item nav-link">
        Profile
      </NavLink>

      <button
        className="btn btn-danger btn-sm px-3 py-1"
        style={{ height: "35px", marginTop: "-4px"}}
        onClick={handleLogout}
      >
        Logout
      </button>
    </>
  ) : (
    <button
      className="btn btn-primary btn-sm px-3 py-1"
      style={{ height: "35px", marginTop: "-4px"}}
      onClick={() => navigate("/login")}
    >
      Login
    </button>
  )}

</div>

        </div>
      </nav>
    </>
  );
}