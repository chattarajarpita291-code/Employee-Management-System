import { useState } from "react";
import Layout from "../components/Layout";

function Leaves() {
  const [leaves, setLeaves] = useState([
    {
      id: 1,
      name: "Arpita",
      reason: "Sick Leave",
      status: "Pending",
    },
    {
      id: 2,
      name: "Rahul",
      reason: "Vacation",
      status: "Pending",
    },
  ]);

  function updateStatus(id, status) {
    const updatedLeaves = leaves.map((leave) => {
      if (leave.id === id) {
        return {
          ...leave,
          status,
        };
      }

      return leave;
    });

    setLeaves(updatedLeaves);
  }

  return (
    <Layout>
      <h1>Leave Management</h1>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              <td>{leave.id}</td>
              <td>{leave.name}</td>
              <td>{leave.reason}</td>
              <td>{leave.status}</td>

              <td>
                <button
                  onClick={() =>
                    updateStatus(leave.id, "Approved")
                  }
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    updateStatus(leave.id, "Rejected")
                  }
                  style={{ marginLeft: "10px" }}
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}

export default Leaves;