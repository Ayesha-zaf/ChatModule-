import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase"; 
import "./AdminPanel.css"; 

export default function ClientPanel() {
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/client";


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
        <h2 className="brand">Welcome to Client Panel</h2>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="admin-body">

        {/* SIDEBAR */}
        <div className="admin-sidebar">
          <ul>
            <li>
              <Link to="/client" className="sidebar-link">
                🏠 Home
              </Link>
            </li>

            <li>
              <Link to="messages" className="sidebar-link">
                💬 Messages
              </Link>
            </li>

            <li>📁 Projects</li>
            <li>⚙️ Settings</li>
          </ul>
        </div>

        {/* MAIN CONTENT */}
        <div className="admin-content">

          {/* SHOW HOME ONLY ON /client */}
          {isHome && (
            <>
              <div className="card">
                <h3>Your Requests</h3>
                <p>5</p>
              </div>

              <div className="card">
                <h3>Active Conversations</h3>
                <p>2</p>
              </div>

              <div className="card">
                <h3>Pending Replies</h3>
                <p>1</p>
              </div>
            </>
          )}

          {/* THIS LOADS /client/messages */}
          <Outlet />

        </div>

      </div>
    </div>
  );
}