import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Authentication.css";

function Authentication() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <h2>Please login to view authentication details</h2>;
  }

  return (
    <div className="auth-page">
      <h1>Authentication & Security</h1>

      <div className="auth-card">
        <h3>Authentication Overview</h3>
        <p>Status: <b className="active">Logged In</b></p>
        <p>User Role: Admin (Simulated)</p>
        <p>User: {user.name}</p>
      </div>

      <div className="auth-card">
        <h3>Session Details</h3>
        <p>Login Method: Email & Password</p>
        <p>Session Storage: Context API + LocalStorage</p>
        <p>Session Active Since: Today</p>
        <p>Session Expiry: On Logout</p>
      </div>

      <div className="auth-card">
        <h3>Security Settings</h3>
        <p>Change Password (UI Only)</p>
        <p>Two-Factor Authentication: Coming Soon</p>
        <p>Logout from All Devices (Simulated)</p>
      </div>

      <div className="auth-card">
        <h3>Login Activity</h3>
        <p>Last Login: Today</p>
        <p>Device: Web Browser</p>
        <p>Location: India (Simulated)</p>
      </div>
    </div>
  );
}

export default Authentication;
