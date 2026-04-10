import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const isAuthPage = ["/", "/signup"].includes(location.pathname);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left" onClick={() => navigate("/dashboard")}>
          <span className="navbar-logo-mark" />
          <span className="navbar-logo">AI Health</span>
        </div>

        {!isAuthPage && (
          <nav className="navbar-links">
            <Link
              to="/dashboard"
              className={`nav-link ${isActive("/dashboard") ? "nav-link-active" : ""}`}
            >
              Dashboard
            </Link>
            <Link
              to="/disease"
              className={`nav-link ${isActive("/disease") ? "nav-link-active" : ""}`}
            >
              Disease
            </Link>
            <Link
              to="/heart"
              className={`nav-link ${isActive("/heart") ? "nav-link-active" : ""}`}
            >
              Heart
            </Link>
            <Link
              to="/diabetes"
              className={`nav-link ${isActive("/diabetes") ? "nav-link-active" : ""}`}
            >
              Diabetes
            </Link>
            <Link
              to="/history"
              className={`nav-link ${isActive("/history") ? "nav-link-active" : ""}`}
            >
              History
            </Link>
          </nav>
        )}

        <div className="navbar-actions">
          {isAuthPage ? (
            <>
              {location.pathname === "/" && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => navigate("/signup")}
                >
                  Sign up
                </button>
              )}
              {location.pathname === "/signup" && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => navigate("/")}
                >
                  Login
                </button>
              )}
            </>
          ) : (
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}