import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Settings.css";

function Settings() {
  const { user } = useContext(AuthContext);

  const [theme, setTheme] = useState("Light");
  const [emailNotif, setEmailNotif] = useState(true);
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    if (user) {
      setTheme(localStorage.getItem("theme") || "Light");
      setEmailNotif(localStorage.getItem("emailNotif") !== "false");
      setLanguage(localStorage.getItem("language") || "English");
    }
  }, [user]);

  const saveSettings = () => {
    localStorage.setItem("theme", theme);
    localStorage.setItem("emailNotif", emailNotif);
    localStorage.setItem("language", language);
    alert("Settings saved (frontend-only)");
  };

  if (!user) {
    return <h2>Please login to access settings</h2>;
  }

  return (
    <div className="settings-page">
      <h1>Settings</h1>

      <div className="settings-card">
        <h3>Profile</h3>
        <p>Name: {user.name}</p>
        <p>Role: Admin (Simulated)</p>
      </div>

      <div className="settings-card">
        <h3>Appearance</h3>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}  className="form-control w-25">
          <option>Light</option>
          <option>Dark</option>
        </select>
      </div>

      <div className="settings-card">
        <h3>Notifications</h3>
        <label>
          <input
            type="checkbox"
            checked={emailNotif}
            onChange={(e) => setEmailNotif(e.target.checked)}
            
          />
          Email Notifications
        </label>
      </div>

      <div className="settings-card">
        <h3>Preferences</h3>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}className="form-control w-25" >
          <option>English</option>
          <option>Hindi</option>
        </select>
      </div>

      <div className="settings-card">
        <h3>Security</h3>
        <p>Change Password (UI Only)</p>
        <p>Logout from all devices (Simulated)</p>
      </div>

      <button className="save-btn" onClick={saveSettings}>
        Save Settings
      </button>
    </div>
  );
}

export default Settings;
