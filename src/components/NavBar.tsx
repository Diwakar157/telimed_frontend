import { Link, useNavigate } from "react-router-dom";

function NavBar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav style={{ padding: "10px", background: "#1976d2", color: "white" }}>
      <Link to="/labs" style={{ marginRight: "15px", color: "white" }}>
        Labs
      </Link>
      <Link to="/appointments" style={{ marginRight: "15px", color: "white" }}>
        Appointments
      </Link>
      <button
        onClick={handleLogout}
        style={{
          background: "white",
          color: "#1976d2",
          border: "none",
          padding: "5px 10px",
          cursor: "pointer",
          borderRadius: "4px",
        }}
      >
        Logout
      </button>
    </nav>
  );
}

export default NavBar;   // ✅ default export
