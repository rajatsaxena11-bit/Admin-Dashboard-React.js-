import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Applications.css";

function Applications() {
  const { user } = useContext(AuthContext);
  const [apps, setApps] = useState([]);

  useEffect(() => {
    if (user) {
      // fake data (API-ready)
      setApps([
        { id: 1, name: "Job Portal", status: "Approved" },
        { id: 2, name: "E-Commerce App", status: "Pending" },
        { id: 3, name: "Admin Dashboard", status: "Rejected" },
      ]);
    }
  }, [user]);

  if (!user) {
    return <h2>Please login to access applications</h2>;
  }

  return (
    <div className="applications-page">
      <h1>Applications</h1>

      <table>
        <thead>
          <tr>
            <th>Application Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {apps.map((app) => (
            <tr key={app.id}>
              <td>{app.name}</td>
              <td className={`status ${app.status.toLowerCase()}`}>
                {app.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Applications;
