import { useEffect, useState } from "react";
import "./Reports.css";

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


function Reports() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="reports-page">
        <h2>Please login to access reports</h2>
      </div>
    );
  }


  const [reports, setReports] = useState([]);
  const [form, setForm] = useState({
    name: "",
    date: "",
    status: "Completed",
  });

  // load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("reportsData"));
    if (saved) setReports(saved);
  }, []);

  // save to localStorage
  useEffect(() => {
    localStorage.setItem("reportsData", JSON.stringify(reports));
  }, [reports]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.date) {
      alert("Fill all fields");
      return;
    }

    setReports([...reports, { ...form, id: Date.now() }]);
    setForm({ name: "", date: "", status: "Completed" });
  };

  const deleteReport = (id) => {
    setReports(reports.filter((r) => r.id !== id));
  };
  useEffect(() => {
  if (user) {
    const saved = JSON.parse(localStorage.getItem("reportsData"));
    if (saved) setReports(saved);
  }
}, [user]);


  return (
    <div className="reports-page">
      <h1>Reports</h1>

      {/* Add Report */}
      <form className="add-report" onSubmit={handleSubmit}>
        <input
          placeholder="Report Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Month / Date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option>Completed</option>
          <option>In Progress</option>
          <option>Pending</option>
        </select>

        <button>Add Report</button>
      </form>

      {/* Reports Table */}
      <div className="report-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.date}</td>
                <td>{r.status}</td>
                <td>
                  <button className="btn danger" onClick={() => deleteReport(r.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {reports.length === 0 && (
              <tr>
                <td colSpan="4">No reports added yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Reports;
