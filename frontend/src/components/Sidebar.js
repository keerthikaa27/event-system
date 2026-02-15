import { Link } from "react-router-dom";
import "../styles/sidebar.css";

export default function Sidebar({ open, setOpen }) {
  const token = localStorage.getItem("token");
  const payload = token ? JSON.parse(atob(token.split(".")[1])) : null;
  const isAdmin = payload?.role === "admin";

  return (
    <div className={`sidebar ${open ? "open" : ""}`}>
      <div className="top">
        <h2>Event Operations</h2>
        <span className="close" onClick={() => setOpen(false)}>
          ✕
        </span>
      </div>

      {isAdmin ? (
        <>
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/vendors">Vendors</Link>
          <Link to="/admin/events">Events</Link>
          <Link to="/admin/assignments">Assignments</Link>
          <Link to="/admin/performance">Performance</Link>
        </>
      ) : (
        <>
          <Link to="/vendor">My Work</Link>
        </>
      )}

      <button
        className="logout"
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}
