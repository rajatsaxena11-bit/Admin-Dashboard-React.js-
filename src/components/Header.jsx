import "./Header.css";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Header() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="topbar">
      <div className="search-box">
        🔍
        <input type="text" placeholder="Search..." />
      </div>

      <div className="topbar-right">
        <span className="icon">🌐</span>
        <span className="icon">🔔</span>
        <span className="icon">📩</span>

        {user && (
          <>
            <span className="username">Hi, {user.name}</span>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
