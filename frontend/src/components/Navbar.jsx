import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="dot"></span> Mini CRM
      </div>
      <div className="navbar-links">
        <Link to="/">Dashboard</Link>
        <Link to="/leads">Leads</Link>
        <Link to="/leads/new">+ Add Lead</Link>
      </div>
      <div className="navbar-user">
        <span>{user.name || "User"}</span>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
