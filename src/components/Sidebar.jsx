import { NavLink } from "react-router-dom";
import "./Sidebar.css";


function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <div>
          <h2>DashPro</h2>
          
        </div>
      </div>

      <nav className="menu">
        <NavLink to="/" end className="menu-item">
          📊 Dashboard
        </NavLink>

        <NavLink to="/reports" className="menu-item">
          📈 Reports
        </NavLink>

        <div className="menu-title">Management</div>

        <NavLink to="/applications" className="menu-item">
          🧩 Applications
        </NavLink>

        <NavLink to="/customers" className="menu-item">
          👥 Customers
        </NavLink>

        <NavLink to="/projects" className="menu-item">
          📁 Projects
        </NavLink>

        <div className="menu-title">Settings</div>

        <NavLink to="/authentication" className="menu-item">
          🔐 Authentication
        </NavLink>

        <NavLink to="/settings" className="menu-item">
          ⚙️ Settings
        </NavLink>
      </nav>

      <div className="download-box">
        <p>Downloading Center</p>
        <button>Upgrade</button>
      </div>
    </aside>
  );
}

export default Sidebar;
