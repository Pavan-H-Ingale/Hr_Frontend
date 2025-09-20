import React from "react";

export default function Payroll() {
  const payrollData = [
    { id: 1, name: "Amit Sharma", month: "August", salary: "₹60,000" },
    { id: 2, name: "Priya Singh", month: "August", salary: "₹80,000" },
  ];

  return (
    <div>
      <h2>Payroll Management</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Month</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {payrollData.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.name}</td>
              <td>{row.month}</td>
              <td>{row.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
