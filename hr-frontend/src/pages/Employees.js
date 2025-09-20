import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap CSS
import "./Employees.css"; // Custom CSS for Delete button hover

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    empCode: "",
    name: "",
    email: "",
    department: "",
    designation: "",
    salary: "",
  });
  const [showForm, setShowForm] = useState(false);

  // Fetch Employees
  const fetchEmployees = () => {
    fetch(" ")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching employees:", err));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add Employee
  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8080/api/employees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then(() => {
        fetchEmployees();
        setForm({
          empCode: "",
          name: "",
          email: "",
          department: "",
          designation: "",
          salary: "",
        });
        setShowForm(false);
      })
      .catch((err) => console.error("Error adding employee:", err));
  };

  // Delete Employee
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      fetch(`http://localhost:8080/api/employees/${id}`, { method: "DELETE" })
        .then((res) => {
          if (res.ok) fetchEmployees();
          else alert("Error deleting employee");
        })
        .catch((err) => console.error("Error deleting employee:", err));
    }
  };

  return (
    <div className="container mt-4">
      <h2>Employees Management</h2>
      <button
        className="btn btn-primary mb-3"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? "Close Form" : "+ Add Employee"}
      </button>

      {/* Add Employee Form */}
      {showForm && (
        <form className="mb-3 p-3 border rounded bg-light" onSubmit={handleSubmit}>
          <input
            type="text"
            name="empCode"
            placeholder="Emp Code"
            value={form.empCode}
            onChange={handleChange}
            required
            className="form-control mb-2"
          />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            className="form-control mb-2"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="form-control mb-2"
          />
          <input
            type="text"
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            className="form-control mb-2"
          />
          <input
            type="text"
            name="designation"
            placeholder="Designation"
            value={form.designation}
            onChange={handleChange}
            className="form-control mb-2"
          />
          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={form.salary}
            onChange={handleChange}
            className="form-control mb-2"
          />
          <button type="submit" className="btn btn-success">
            Save
          </button>
        </form>
      )}

      {/* Employees Table */}
      <table className="table table-bordered table-striped">
        <thead className="table-primary">
          <tr>
            <th>ID</th>
            <th>Emp Code</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.empCode}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.designation}</td>
              <td>{emp.salary}</td>
              <td>
                <button
                  className="btn btn-outline-secondary delete-btn"
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
