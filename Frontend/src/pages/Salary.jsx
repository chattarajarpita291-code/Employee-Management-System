import { useState } from "react";
import Layout from "../components/Layout";

function Salary() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Arpita",
      salary: 35000,
      status: "Pending",
    },
    {
      id: 2,
      name: "Rahul",
      salary: 45000,
      status: "Paid",
    },
    {
      id: 3,
      name: "Priya",
      salary: 30000,
      status: "Pending",
    },
  ]);

  function paySalary(id) {
    const updatedEmployees = employees.map((employee) => {
      if (employee.id === id) {
        return {
          ...employee,
          status: "Paid",
        };
      }

      return employee;
    });

    setEmployees(updatedEmployees);
  }

  return (
    <Layout>
      <h1>Salary Management</h1>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Salary</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>₹{employee.salary}</td>
              <td>{employee.status}</td>

              <td>
                {employee.status === "Paid" ? (
                  <button disabled>Paid</button>
                ) : (
                  <button
                    onClick={() => paySalary(employee.id)}
                  >
                    Pay Salary
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}

export default Salary;