import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Customers.css";

function Customers() {
  const { user } = useContext(AuthContext);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    if (user) {
      // Fake data (API-ready)
      setCustomers([
        { id: 1, name: "Rohit Sharma", email: "rohit@mail.com", status: "Active" },
        { id: 2, name: "Ananya Verma", email: "ananya@mail.com", status: "Inactive" },
        { id: 3, name: "Kunal Singh", email: "kunal@mail.com", status: "Active" },
      ]);
    }
  }, [user]);

  if (!user) {
    return <h2>Please login to view customers</h2>;
  }

  return (
    <div className="customers-page">
      <h1>Customers</h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td className={`status ${c.status.toLowerCase()}`}>
                {c.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Customers;
