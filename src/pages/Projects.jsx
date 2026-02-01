import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Projects.css";

function Projects() {
  const { user } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (user) {
      // Fake data (API-ready)
      setProjects([
        {
          id: 1,
          name: "Admin Dashboard",
          owner: "Internal Team",
          status: "Active",
        },
        {
          id: 2,
          name: "E-commerce Platform",
          owner: "Client",
          status: "In Progress",
        },
        {
          id: 3,
          name: "Analytics System",
          owner: "Research",
          status: "Completed",
        },
      ]);
    }
  }, [user]);

  if (!user) {
    return <h2>Please login to access projects</h2>;
  }

  return (
    <div className="projects-page">
      <h1>Projects</h1>

      <table>
        <thead>
          <tr>
            <th>Project Name</th>
            <th>Owner</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.owner}</td>
              <td className={`status ${p.status.toLowerCase().replace(" ", "-")}`}>
                {p.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Projects;
