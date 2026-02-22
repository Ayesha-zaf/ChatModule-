import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase"; 
import "./AdminPanel.css";

export default function AdminPanel() {
  const location = useLocation();
  const navigate = useNavigate();

  const isDashboard = location.pathname === "/admin";

  
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login"); 
    } catch (error) {
      console.error("Logout Error:", error.message);
    }
  };

  return (
    <div className="admin-wrapper">

      {/* TOP NAVBAR */}
      <div className="admin-topbar">
        <h2 className="brand">Welcome to Admin Panel</h2>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="admin-body">

        {/* SIDEBAR */}
        <div className="admin-sidebar">
          <ul>
            <li>
              <Link to="/admin" className="sidebar-link">
                📊 Dashboard
              </Link>
            </li>

            <li>
              <Link to="messages" className="sidebar-link">
                💬 Messages
              </Link>
            </li>

            <li>👥 Clients</li>
            <li>⚙️ Settings</li>
          </ul>
        </div>

        {/* MAIN CONTENT */}
        <div className="admin-content">

          {/* SHOW DASHBOARD ONLY ON /admin */}
          {isDashboard && (
            <>
              <div className="card">
                <h3>Total Clients</h3>
                <p>10</p>
              </div>

              <div className="card">
                <h3>Active Chats</h3>
                <p>3</p>
              </div>

              <div className="card">
                <h3>Pending Requests</h3>
                <p>2</p>
              </div>
            </>
          )}

          {/* THIS LOADS /admin/messages */}
          <Outlet />

        </div>

      </div>
    </div>
  );
}