import { useState } from "react";
import Layout from "../components/Layout";

function Attendance() {
  const [attendance, setAttendance] = useState([
    {
      id: 1,
      name: "Arpita",
      status: "Present",
    },
    {
      id: 2,
      name: "Rahul",
      status: "Absent",
    },
    {
      id: 3,
      name: "Priya",
      status: "Present",
    },
  ]);

  function toggleAttendance(id) {
    const updated = attendance.map((employee) => {
      if (employee.id === id) {
        return {
          ...employee,
          status:
            employee.status === "Present"
              ? "Absent"
              : "Present",
        };
      }

      return employee;
    });

    setAttendance(updated);
  }

  return (
    <Layout>
      <h1>Attendance</h1>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>

              <td>{employee.status}</td>

              <td>
                <button
                  onClick={() =>
                    toggleAttendance(employee.id)
                  }
                >
                  {employee.status === "Present"
                    ? "Mark Absent"
                    : "Mark Present"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}

export default Attendance;